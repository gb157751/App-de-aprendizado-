import 'dotenv/config';
import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(express.json({ limit: '1mb' }));

const port = Number(process.env.PORT || 3000);
const geminiApiKey = process.env.GEMINI_API_KEY?.trim() || '';
const geminiModel = process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash';
const groqApiKey = process.env.GROQ_API_KEY?.trim() || '';
const groqModel = process.env.GROQ_MODEL?.trim() || 'llama-3.3-70b-versatile';
const requestedProvider = (process.env.AI_PROVIDER || '').trim().toLowerCase();

const supabaseUrl = process.env.SUPABASE_URL?.trim() || '';
const supabaseSecretKey =
  process.env.SUPABASE_SECRET_KEY?.trim() ||
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
  '';

const supabase =
  supabaseUrl && supabaseSecretKey
    ? createClient(supabaseUrl, supabaseSecretKey, {
        auth: { autoRefreshToken: false, persistSession: false }
      })
    : null;

const DATA_DIR = path.join(process.cwd(), 'data');
const TOPICS_FILE = path.join(DATA_DIR, 'topics.json');
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json');
const BOOKS_FILE = path.join(DATA_DIR, 'books.json');

export const KNOWLEDGE_AREAS = [
  'Engenharia de Software & Tecnologia',
  'Inteligência Artificial & Ciência de Dados',
  'Filosofia & Ética',
  'Matemática & Lógica',
  'Língua Portuguesa & Retórica',
  'História Geral & Civilizações',
  'Biografias & Grandes Mentes',
  'Ciências Naturais & Astronomia',
  'Psicologia & Neurociência',
  'Economia & Finanças',
  'Arte, Literatura & Música',
  'Geopolítica & Atualidades'
];

function resolveAiProvider() {
  if (requestedProvider === 'gemini' && geminiApiKey) return 'gemini';
  if (requestedProvider === 'groq' && groqApiKey) return 'groq';
  if (geminiApiKey) return 'gemini';
  if (groqApiKey) return 'groq';
  return null;
}

function getLocalDateString(input) {
  if (typeof input === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
    return input;
  }
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
}

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile(filePath, fallback) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

async function writeJsonFile(filePath, value) {
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(value, null, 2), 'utf8');
}

function normalizeAiTopic(raw) {
  const summaryText = Array.isArray(raw.summary)
    ? raw.summary.map((s) => String(s).trim()).filter(Boolean).join('\n\n')
    : String(raw.summary || '').trim();

  const keyPoints = Array.isArray(raw.key_points)
    ? raw.key_points.map((p) => String(p).trim()).filter(Boolean).slice(0, 5)
    : [];

  const word = String(raw.word_of_the_day?.word || '').trim();
  const meaning = String(raw.word_of_the_day?.meaning || '').trim();
  const category = String(raw.category || '').trim();
  const title = String(raw.title || '').trim();
  const practicalChallenge = String(raw.practical_challenge || '').trim();
  const duration = String(raw.duration || '8 min').trim() || '8 min';

  if (
    !category ||
    !title ||
    !summaryText ||
    keyPoints.length < 2 ||
    !word ||
    !meaning ||
    !practicalChallenge
  ) {
    throw new Error('A IA retornou um tema incompleto ou fora do formato esperado.');
  }

  return {
    id: raw.id || crypto.randomUUID(),
    category,
    title,
    summary: summaryText,
    key_points: keyPoints,
    word_of_the_day: { word, meaning },
    practical_challenge: practicalChallenge,
    duration
  };
}

function buildSystemPrompt() {
  return [
    'Você é um mentor acadêmico multidisciplinar e curador de conhecimento.',
    'Gere um micro-estudo envolvente, claro e preciso em português brasileiro.',
    'Responda SOMENTE com um objeto JSON válido neste formato exato:',
    '{"category":"área do conhecimento","title":"título instigante e específico","summary":"dois parágrafos curtos e ricos em conteúdo separados por uma linha em branco (\\n\\n)","key_points":["ideia-chave 1","ideia-chave 2","ideia-chave 3"],"word_of_the_day":{"word":"termo relevante","meaning":"definição clara e objetiva"},"practical_challenge":"desafio prático curto que o estudante possa fazer em poucos minutos","duration":"6 min a 10 min"}',
    'Regras: não use Markdown fora do JSON, não invente citações literais nem fatos biográficos incertos, e traga sempre um ângulo novo e curioso.'
  ].join(' ');
}

function buildUserPrompt({ area, customTopic, excludeTitles = [], date }) {
  const chosenArea =
    area && area !== 'Todas' && area !== 'Aleatória'
      ? area
      : KNOWLEDGE_AREAS[Math.floor(Math.random() * KNOWLEDGE_AREAS.length)];

  const parts = [];
  if (customTopic) {
    parts.push(`Gere um tema inédito de estudo sobre "${customTopic}".`);
    if (area && area !== 'Todas' && area !== 'Aleatória') {
      parts.push(`Conecte com a área "${area}".`);
    } else {
      parts.push(`Classifique na área do conhecimento mais adequada.`);
    }
  } else {
    parts.push(
      `Gere um assunto novo e fascinante dentro da área "${chosenArea}"${date ? ` para a data ${date}` : ''}.`
    );
    parts.push(
      `Escolha um conceito, fenômeno, obra, personagem histórico ou ideia realmente interessante que desperte curiosidade.`
    );
  }

  if (excludeTitles.length > 0) {
    const recent = excludeTitles.slice(-25).join(' | ');
    parts.push(`IMPORTANTE: NÃO repita nem parafraseie nenhum destes temas já vistos: ${recent}.`);
  }

  return parts.join(' ');
}

async function generateWithGemini(systemPrompt, userPrompt) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    geminiModel
  )}:generateContent?key=${encodeURIComponent(geminiApiKey)}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
      generationConfig: {
        temperature: 0.8,
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT',
          required: [
            'category',
            'title',
            'summary',
            'key_points',
            'word_of_the_day',
            'practical_challenge',
            'duration'
          ],
          properties: {
            category: { type: 'STRING' },
            title: { type: 'STRING' },
            summary: { type: 'STRING' },
            key_points: {
              type: 'ARRAY',
              items: { type: 'STRING' }
            },
            word_of_the_day: {
              type: 'OBJECT',
              required: ['word', 'meaning'],
              properties: {
                word: { type: 'STRING' },
                meaning: { type: 'STRING' }
              }
            },
            practical_challenge: { type: 'STRING' },
            duration: { type: 'STRING' }
          }
        }
      }
    })
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => '');
    throw new Error(`Gemini recusou a solicitação (HTTP ${response.status}): ${errBody.slice(0, 180)}`);
  }

  const data = await response.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('Gemini retornou uma resposta vazia.');
  }

  return normalizeAiTopic(JSON.parse(text));
}

async function generateWithGroq(systemPrompt, userPrompt) {
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      authorization: `Bearer ${groqApiKey}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify({
      model: groqModel,
      temperature: 0.75,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt }
      ]
    })
  });

  if (!response.ok) {
    const errBody = await response.text().catch(() => '');
    throw new Error(`Groq recusou a solicitação (HTTP ${response.status}): ${errBody.slice(0, 180)}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content;
  if (typeof text !== 'string' || !text.trim()) {
    throw new Error('Groq retornou uma resposta vazia.');
  }

  return normalizeAiTopic(JSON.parse(text));
}

async function generateTopicFromAi(options) {
  const provider = resolveAiProvider();
  if (!provider) {
    throw new Error('Nenhuma chave de IA configurada. Defina GEMINI_API_KEY ou GROQ_API_KEY no arquivo .env.');
  }
  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(options);
  if (provider === 'gemini') {
    return generateWithGemini(systemPrompt, userPrompt);
  }
  return generateWithGroq(systemPrompt, userPrompt);
}

async function getAllKnownTitles() {
  const store = await readJsonFile(TOPICS_FILE, { daily: {}, library: [] });
  const titles = new Set([
    ...Object.values(store.daily || {}).map((t) => t.title),
    ...(store.library || []).map((t) => t.title)
  ]);

  if (supabase) {
    try {
      const { data: dailyRows } = await supabase
        .from('daily_topics')
        .select('title')
        .order('created_at', { ascending: false })
        .limit(30);
      for (const row of dailyRows || []) titles.add(row.title);

      const { data: suggestedRows } = await supabase
        .from('suggested_topics')
        .select('title')
        .order('created_at', { ascending: false })
        .limit(30);
      for (const row of suggestedRows || []) titles.add(row.title);
    } catch {
      // Ignora se alguma tabela ainda não existir no Supabase
    }
  }
  return Array.from(titles).filter(Boolean);
}

async function saveTopicToLibrary(topic) {
  const store = await readJsonFile(TOPICS_FILE, { daily: {}, library: [] });
  const exists = (store.library || []).some(
    (item) => item.title.toLowerCase() === topic.title.toLowerCase()
  );
  if (!exists) {
    store.library = [topic, ...(store.library || [])];
    await writeJsonFile(TOPICS_FILE, store);
  }

  if (supabase) {
    try {
      await supabase.from('suggested_topics').insert({
        id: topic.id,
        category: topic.category,
        title: topic.title,
        summary: topic.summary,
        key_points: topic.key_points,
        word_of_the_day: topic.word_of_the_day,
        practical_challenge: topic.practical_challenge
      });
    } catch {
      // Mantém persistência local se suggested_topics ainda não tiver sido criada no Supabase
    }
  }
}

app.get('/', (_request, response) => response.sendFile('index.html', { root: process.cwd() }));
app.get('/app.js', (_request, response) => response.sendFile('app.js', { root: process.cwd() }));
app.get('/styles.css', (_request, response) => response.sendFile('styles.css', { root: process.cwd() }));

app.get('/api/status', (_request, response) => {
  const provider = resolveAiProvider();
  response.json({
    aiConfigured: Boolean(provider),
    aiProvider: provider,
    aiModel: provider === 'gemini' ? geminiModel : provider === 'groq' ? groqModel : null,
    geminiConfigured: Boolean(geminiApiKey),
    groqConfigured: Boolean(groqApiKey),
    supabaseConfigured: Boolean(supabase),
    storageMode: supabase ? 'supabase+local' : 'local-json',
    dailyTopicReady: Boolean(provider)
  });
});

app.get('/api/areas', (_request, response) => {
  response.json({ areas: KNOWLEDGE_AREAS });
});

app.get('/api/daily-topic', async (request, response) => {
  const today = getLocalDateString(request.query.date);

  try {
    if (supabase) {
      const { data: existingTopic, error: readError } = await supabase
        .from('daily_topics')
        .select('*')
        .eq('created_at', today)
        .maybeSingle();

      if (!readError && existingTopic) {
        return response.json(existingTopic);
      }
    }

    const store = await readJsonFile(TOPICS_FILE, { daily: {}, library: [] });
    if (store.daily?.[today]) {
      return response.json(store.daily[today]);
    }

    const provider = resolveAiProvider();
    if (!provider) {
      return response.status(503).json({
        error: 'Configure GEMINI_API_KEY (ou GROQ_API_KEY) no arquivo .env para gerar temas com IA.'
      });
    }

    const knownTitles = await getAllKnownTitles();
    const topic = await generateTopicFromAi({ date: today, excludeTitles: knownTitles });

    store.daily[today] = { ...topic, created_at: today };
    await writeJsonFile(TOPICS_FILE, store);
    await saveTopicToLibrary(topic);

    if (supabase) {
      const { data: savedTopic, error: saveError } = await supabase
        .from('daily_topics')
        .upsert(
          {
            category: topic.category,
            title: topic.title,
            summary: topic.summary,
            key_points: topic.key_points,
            word_of_the_day: topic.word_of_the_day,
            practical_challenge: topic.practical_challenge,
            created_at: today
          },
          { onConflict: 'created_at' }
        )
        .select('*')
        .single();

      if (!saveError && savedTopic) {
        return response.json({ ...savedTopic, duration: topic.duration });
      }
    }

    return response.json(store.daily[today]);
  } catch (error) {
    console.error('Falha ao carregar o tema diário:', error.message);
    return response.status(502).json({ error: error.message || 'Não foi possível gerar ou carregar o tema de hoje.' });
  }
});

app.post('/api/topics/suggest', async (request, response) => {
  const provider = resolveAiProvider();
  if (!provider) {
    return response.status(503).json({
      error: 'Configure GEMINI_API_KEY (ou GROQ_API_KEY) no arquivo .env para sugerir novos assuntos.'
    });
  }

  const { area, customTopic, excludeTitles = [], setAsToday = false, date } = request.body || {};
  const targetDate = getLocalDateString(date);

  try {
    const knownTitles = await getAllKnownTitles();
    const combinedExclude = Array.from(new Set([...knownTitles, ...(Array.isArray(excludeTitles) ? excludeTitles : [])]));
    const topic = await generateTopicFromAi({
      area: typeof area === 'string' ? area.trim() : '',
      customTopic: typeof customTopic === 'string' ? customTopic.trim() : '',
      excludeTitles: combinedExclude
    });

    await saveTopicToLibrary(topic);

    if (setAsToday) {
      const store = await readJsonFile(TOPICS_FILE, { daily: {}, library: [] });
      store.daily[targetDate] = { ...topic, created_at: targetDate };
      await writeJsonFile(TOPICS_FILE, store);

      if (supabase) {
        await supabase
          .from('daily_topics')
          .upsert(
            {
              category: topic.category,
              title: topic.title,
              summary: topic.summary,
              key_points: topic.key_points,
              word_of_the_day: topic.word_of_the_day,
              practical_challenge: topic.practical_challenge,
              created_at: targetDate
            },
            { onConflict: 'created_at' }
          );
      }
    }

    return response.status(201).json(topic);
  } catch (error) {
    console.error('Falha ao sugerir novo assunto:', error.message);
    return response.status(502).json({ error: error.message || 'Não foi possível sugerir um novo assunto.' });
  }
});

app.get('/api/topics', async (_request, response) => {
  try {
    const store = await readJsonFile(TOPICS_FILE, { daily: {}, library: [] });
    const byId = new Map();

    for (const item of store.library || []) {
      if (item?.id) byId.set(item.id, item);
    }

    if (supabase) {
      try {
        const { data: suggested } = await supabase
          .from('suggested_topics')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100);
        for (const item of suggested || []) {
          if (item?.id && !byId.has(item.id)) byId.set(item.id, item);
        }
      } catch {
        // Ignora caso a tabela ainda não exista
      }
    }

    return response.json({ topics: Array.from(byId.values()) });
  } catch (error) {
    return response.status(500).json({ error: 'Erro ao listar assuntos salvos.' });
  }
});

app.get('/api/progress', async (_request, response) => {
  const progress = await readJsonFile(PROGRESS_FILE, { completed: [], notes: {} });
  return response.json(progress);
});

app.post('/api/progress', async (request, response) => {
  const { completed, notes } = request.body || {};
  const payload = {
    completed: Array.isArray(completed) ? completed : [],
    notes: notes && typeof notes === 'object' ? notes : {}
  };
  await writeJsonFile(PROGRESS_FILE, payload);
  return response.json({ ok: true });
});


app.post('/api/topics/feedback', async (request, response) => {
  const provider = resolveAiProvider();
  if (!provider) {
    return response.status(503).json({
      error: 'Configure GEMINI_API_KEY (ou GROQ_API_KEY) no .env para avaliar sua explicação.'
    });
  }

  const { title, category, keyPoints = [], explanation = '' } = request.body || {};
  const text = String(explanation || '').trim();
  if (text.length < 10) {
    return response.status(400).json({ error: 'Fale ou escreva um pouco mais sobre o que aprendeu antes de avaliar.' });
  }

  const systemPrompt =
    'Você é um tutor gentil e direto usando a Técnica Feynman. Avalie a explicação do estudante em português brasileiro. Responda SOMENTE um JSON válido com este formato: {"strengths":"o que o estudante acertou bem (1 frase)","gap":"o que faltou ou pode ficar mais claro (1 frase)","follow_up":"1 pergunta curta para aprofundar o raciocínio"}.';
  const userPrompt = `Tema: ${title} (${category}).\nPontos-chave esperados: ${(Array.isArray(keyPoints) ? keyPoints : []).join(' | ')}\nExplicação do estudante: ${text}`;

  try {
    let feedbackText = '';
    if (provider === 'gemini') {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        geminiModel
      )}:generateContent?key=${encodeURIComponent(geminiApiKey)}`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents: [{ role: 'user', parts: [{ text: userPrompt }] }],
          generationConfig: {
            temperature: 0.5,
            responseMimeType: 'application/json',
            responseSchema: {
              type: 'OBJECT',
              required: ['strengths', 'gap', 'follow_up'],
              properties: {
                strengths: { type: 'STRING' },
                gap: { type: 'STRING' },
                follow_up: { type: 'STRING' }
              }
            }
          }
        })
      });
      if (!res.ok) throw new Error(`Gemini recusou a avaliação (HTTP ${res.status}).`);
      const data = await res.json();
      feedbackText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else {
      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { authorization: `Bearer ${groqApiKey}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          model: groqModel,
          temperature: 0.5,
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ]
        })
      });
      if (!res.ok) throw new Error(`Groq recusou a avaliação (HTTP ${res.status}).`);
      const data = await res.json();
      feedbackText = data.choices?.[0]?.message?.content || '';
    }

    const parsed = JSON.parse(feedbackText);
    return response.json(parsed);
  } catch (error) {
    console.error('Falha ao avaliar explicação:', error.message);
    return response.status(502).json({ error: error.message || 'Não foi possível avaliar sua explicação agora.' });
  }
});
app.get('/api/books', async (_request, response) => {
  const books = await readJsonFile(BOOKS_FILE, []);
  return response.json({ books: Array.isArray(books) ? books : [] });
});

app.post('/api/books', async (request, response) => {
  const { books } = request.body || {};
  const list = Array.isArray(books) ? books : [];
  await writeJsonFile(BOOKS_FILE, list);
  return response.json({ ok: true });
});
app.listen(port, '127.0.0.1', () => {
  const provider = resolveAiProvider();
  console.log(
    `Ritmo disponível em http://localhost:${port} | IA: ${provider || 'não configurada (usando temas locais)'} | Banco: ${supabase ? 'Supabase + Local' : 'Local JSON'}`
  );
});
