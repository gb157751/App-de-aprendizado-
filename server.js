import 'dotenv/config';
import express from 'express';
import { createClient } from '@supabase/supabase-js';

const app = express();
const port = Number(process.env.PORT || 3000);
const groqApiKey = process.env.GROQ_API_KEY;
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const groqModel = process.env.GROQ_MODEL || 'openai/gpt-oss-20b';

const supabase = supabaseUrl && supabaseSecretKey
  ? createClient(supabaseUrl, supabaseSecretKey, {
      auth: { autoRefreshToken: false, persistSession: false }
    })
  : null;

app.get('/', (_request, response) => response.sendFile('index.html', { root: process.cwd() }));
app.get('/app.js', (_request, response) => response.sendFile('app.js', { root: process.cwd() }));
app.get('/styles.css', (_request, response) => response.sendFile('styles.css', { root: process.cwd() }));

app.get('/api/status', (_request, response) => {
  response.json({
    groqConfigured: Boolean(groqApiKey),
    supabaseConfigured: Boolean(supabase),
    dailyTopicReady: Boolean(groqApiKey && supabase)
  });
});

app.get('/api/daily-topic', async (_request, response) => {
  if (!groqApiKey || !supabase) {
    return response.status(503).json({
      error: 'Configure GROQ_API_KEY, SUPABASE_URL e SUPABASE_SECRET_KEY no arquivo .env.'
    });
  }

  const today = new Date().toISOString().slice(0, 10);

  try {
    const { data: existingTopic, error: readError } = await supabase
      .from('daily_topics')
      .select('*')
      .eq('created_at', today)
      .maybeSingle();

    if (readError) throw readError;
    if (existingTopic) return response.json(existingTopic);

    const generatedResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${groqApiKey}`,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: groqModel,
        temperature: 0.6,
        response_format: { type: 'json_object' },
        messages: [
          {
            role: 'system',
            content: `Você é um mentor acadêmico multidisciplinar. Responda somente um objeto JSON válido com este formato: {"category":"categoria","title":"título","summary":"dois parágrafos curtos separados por uma linha em branco","key_points":["ponto 1","ponto 2","ponto 3"],"word_of_the_day":{"word":"termo","meaning":"significado"},"practical_challenge":"desafio curto"}. Não inclua Markdown. Escreva em português brasileiro e não invente citações ou fatos biográficos incertos.`
          },
          {
            role: 'user',
            content: `Gere um tema de estudo para a data ${today}. Varie entre Engenharia de Software, Filosofia, Matemática, Vocabulário/Língua Portuguesa, História Geral e Biografias Históricas.`
          }
        ]
      })
    });

    if (!generatedResponse.ok) {
      throw new Error(`Groq recusou a solicitação (HTTP ${generatedResponse.status}).`);
    }

    const generated = await generatedResponse.json();
    const generatedText = generated.choices?.[0]?.message?.content;
    if (typeof generatedText !== 'string') throw new Error('Groq retornou uma resposta vazia.');

    const topic = JSON.parse(generatedText);
    if (
      typeof topic.category !== 'string' ||
      typeof topic.title !== 'string' ||
      typeof topic.summary !== 'string' ||
      !Array.isArray(topic.key_points) ||
      typeof topic.word_of_the_day?.word !== 'string' ||
      typeof topic.word_of_the_day?.meaning !== 'string' ||
      typeof topic.practical_challenge !== 'string'
    ) {
      throw new Error('O Gemini retornou um tema fora do formato esperado.');
    }

    const { data: savedTopic, error: saveError } = await supabase
      .from('daily_topics')
      .upsert({ ...topic, created_at: today }, { onConflict: 'created_at' })
      .select('*')
      .single();

    if (saveError) throw saveError;
    return response.json(savedTopic);
  } catch (error) {
    console.error('Falha ao carregar o tema diário:', error.message);
    return response.status(502).json({ error: 'Não foi possível gerar ou carregar o tema de hoje.' });
  }
});

app.listen(port, '127.0.0.1', () => {
  console.log(`Ritmo disponível em http://localhost:${port}`);
});