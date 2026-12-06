const seedTopics = [
  {
    id: 'seed-0',
    category: 'Engenharia de Software & Tecnologia',
    title: 'Inversão de dependência',
    summary: [
      'Uma boa arquitetura faz as partes mais importantes do sistema dependerem de ideias estáveis, não de ferramentas específicas. A regra é simples: os detalhes devem se adaptar às regras de negócio, e não o contrário.',
      'Com interfaces no lugar de implementações concretas, trocar um banco de dados ou serviço externo deixa de exigir mudanças em toda a aplicação. O resultado é um código mais fácil de testar, manter e evoluir.'
    ],
    points: [
      'Módulos de alto nível não devem depender de detalhes de baixo nível.',
      'Abstrações pertencem ao centro das regras de negócio.',
      'Injeção de dependência é uma técnica; inversão de dependência é um princípio.'
    ],
    word: 'Desacoplamento',
    meaning: 'Separação entre componentes para que mudanças em um não se propaguem desnecessariamente aos outros.',
    challenge: 'Escolha uma classe do seu projeto que instancia um serviço diretamente. Faça-a receber uma abstração em vez da implementação concreta.',
    duration: '8 min'
  },
  {
    id: 'seed-1',
    category: 'Filosofia & Ética',
    title: 'O que significa viver bem?',
    summary: [
      'Para Aristóteles, felicidade não era um estado de euforia passageira, mas uma atividade: viver de acordo com aquilo que temos de melhor. Essa ideia, chamada eudaimonia, une propósito, caráter e prática cotidiana.',
      'A virtude também não aparece pronta. Ela se forma pelo hábito, como uma habilidade que amadurece com exercício e reflexão. Uma vida boa, nessa perspectiva, é construída escolha após escolha.'
    ],
    points: [
      'Eudaimonia descreve uma vida plena, não apenas prazer imediato.',
      'Virtudes se desenvolvem com prática consistente.',
      'O contexto importa: equilíbrio é encontrado por julgamento, não por uma fórmula.'
    ],
    word: 'Eudaimonia',
    meaning: 'Conceito grego de florescimento humano ou vida vivida plenamente.',
    challenge: 'Pense em uma escolha recente. Qual virtude você gostaria de ter praticado mais naquela situação?',
    duration: '7 min'
  },
  {
    id: 'seed-2',
    category: 'Matemática & Lógica',
    title: 'A intuição por trás dos limites',
    summary: [
      'Um limite descreve o valor para o qual uma função se aproxima quando a entrada chega perto de determinado ponto. Isso é diferente de simplesmente perguntar o que acontece exatamente naquele ponto.',
      'Essa distinção permite estudar fenômenos com descontinuidades e fundamenta conceitos centrais do cálculo, como derivadas e integrais. A ideia essencial é controlar a aproximação com precisão cada vez maior.'
    ],
    points: [
      'O comportamento próximo a um ponto pode diferir do valor no próprio ponto.',
      'Limites laterais ajudam a identificar descontinuidades.',
      'Derivadas podem ser definidas como limites de taxas de variação.'
    ],
    word: 'Convergência',
    meaning: 'Aproximação progressiva de uma sequência ou função a um valor determinado.',
    challenge: 'Desenhe uma função com um buraco em x = 2, mas cujo limite quando x se aproxima de 2 seja 4.',
    duration: '9 min'
  },
  {
    id: 'seed-3',
    category: 'Língua Portuguesa & Retórica',
    title: 'Precisão também é clareza',
    summary: [
      'Palavras próximas podem carregar intenções distintas. “Eficaz” descreve aquilo que alcança o efeito desejado; “eficiente” acrescenta a relação entre resultado e recursos utilizados.',
      'Escolher o termo exato economiza explicações e evita ambiguidades. Em textos técnicos, essa precisão torna argumentos mais confiáveis e decisões mais fáceis de discutir.'
    ],
    points: [
      'Eficácia mede o alcance do objetivo.',
      'Eficiência considera o uso de recursos para alcançá-lo.',
      'Um processo pode ser eficaz sem ser eficiente, e vice-versa.'
    ],
    word: 'Conciso',
    meaning: 'Que comunica muito com poucas palavras, sem perder o essencial.',
    challenge: 'Reescreva uma mensagem recente em metade das palavras, preservando a ideia principal.',
    duration: '5 min'
  },
  {
    id: 'seed-4',
    category: 'História Geral & Civilizações',
    title: 'A invenção da imprensa',
    summary: [
      'No século XV, Johannes Gutenberg aperfeiçoou na Europa um sistema de tipos móveis metálicos que permitia reproduzir textos em escala. A técnica reduziu o custo de cópia e acelerou a circulação de ideias.',
      'A imprensa não criou sozinha a transformação cultural que veio depois, mas ampliou o alcance de livros, debates religiosos e descobertas científicas. Foi uma nova infraestrutura para compartilhar conhecimento.'
    ],
    points: [
      'Tipos móveis tornaram a reprodução de páginas mais rápida e consistente.',
      'Redes comerciais ajudaram a espalhar a tecnologia pela Europa.',
      'A circulação ampliada de textos mudou educação, religião e ciência.'
    ],
    word: 'Tipografia',
    meaning: 'Técnica e arte de organizar letras e texto para torná-los legíveis e expressivos.',
    challenge: 'Escolha uma ideia que você aprendeu recentemente e explique-a em três frases para alguém de outra área.',
    duration: '8 min'
  },
  {
    id: 'seed-5',
    category: 'Biografias & Grandes Mentes',
    title: 'Ada Lovelace e a imaginação computacional',
    summary: [
      'No século XIX, Ada Lovelace estudou a máquina analítica projetada por Charles Babbage. Em suas notas sobre o equipamento, descreveu um método para calcular números de Bernoulli, frequentemente reconhecido como um dos primeiros algoritmos destinados a uma máquina.',
      'Mais do que prever cálculos automáticos, Lovelace imaginou que máquinas poderiam manipular símbolos e criar música a partir de regras. Sua visão conectou rigor matemático e criatividade muito antes da computação moderna.'
    ],
    points: [
      'Suas notas foram mais extensas do que a tradução que as originou.',
      'Ela diferenciava calcular números de representar outras formas de informação.',
      'Sua história mostra o valor de pensar além do uso imediato de uma tecnologia.'
    ],
    word: 'Algoritmo',
    meaning: 'Conjunto finito e ordenado de instruções para resolver um problema ou realizar uma tarefa.',
    challenge: 'Escreva os passos, sem pular nenhum, para uma máquina preparar sua bebida favorita.',
    duration: '7 min'
  }
];

const defaultAreas = [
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

const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const storeKey = 'ritmo-study-state-v1';
const generatedTopicsKey = 'ritmo-generated-topics-v1';
const booksKey = 'ritmo-books-v1';

const dateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const today = dateKey();
let generatedTopics = loadGeneratedTopics();
let topics = mergeTopics(generatedTopics, seedTopics);
let knowledgeAreas = [...defaultAreas];
let dailyTopic = topics[new Date().getDay() % topics.length];
let state = loadState();
let activeView = 'today';
let activeCategory = 'Todas';
let selectedTopicId = topics[0].id;
let books = loadBooks();
let selectedBookId = books[0]?.id || null;
let selectedSuggestArea = 'Aleatória';
let customSuggestInput = '';
let isGenerating = false;
let isEvaluating = false;
let aiStatus = { aiConfigured: false, aiProvider: null, aiModel: null };
let feedbackByTopic = {};
let toastTimer;
let syncTimer;

// Estado do Pomodoro (persiste entre trocas de aba)
const pomodoro = {
  focusMinutes: 25,
  breakMinutes: 5,
  phase: 'focus',
  secondsLeft: 25 * 60,
  running: false,
  intervalId: null
};

// Estado de transcrição por voz (Web Speech API)
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isRecording = false;
let recordingNotesKey = null;
let interimSpeechText = '';

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
    const completed = (saved.completed || []).map((key) =>
      /^topic-\d+$/.test(key) ? `seed-${key.slice(6)}` : key
    );
    const notes = {};
    for (const [k, v] of Object.entries(saved.notes || {})) {
      const normalizedKey = /^topic-\d+-notes$/.test(k) ? `seed-${k.slice(6)}` : k;
      notes[normalizedKey] = v;
    }
    return { completed, notes };
  } catch {
    return { completed: [], notes: {} };
  }
}

function loadGeneratedTopics() {
  try {
    const saved = JSON.parse(localStorage.getItem(generatedTopicsKey) || '[]');
    return Array.isArray(saved) ? saved.map(normalizeTopic).filter(Boolean) : [];
  } catch {
    return [];
  }
}

function saveGeneratedTopics(list) {
  try {
    localStorage.setItem(generatedTopicsKey, JSON.stringify(list.slice(0, 100)));
  } catch {
    // Ignora limite de armazenamento
  }
}

function mergeTopics(customList, baseList) {
  const byTitle = new Map();
  for (const item of [...customList, ...baseList]) {
    if (!item?.title) continue;
    const key = item.title.toLowerCase();
    if (!byTitle.has(key)) byTitle.set(key, item);
  }
  return Array.from(byTitle.values());
}

function loadBooks() {
  try {
    const saved = JSON.parse(localStorage.getItem(booksKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

let booksSyncTimer;
function saveBooks() {
  try {
    localStorage.setItem(booksKey, JSON.stringify(books));
  } catch {
    showToast('Não foi possível salvar suas leituras neste navegador.');
  }
  clearTimeout(booksSyncTimer);
  booksSyncTimer = setTimeout(() => {
    fetch('/api/books', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ books })
    }).catch(() => {});
  }, 400);
}

function saveState() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(state));
  } catch {
    showToast('Não foi possível salvar neste navegador.');
  }
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    fetch('/api/progress', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(state)
    }).catch(() => {});
  }, 500);
}

function currentStreak() {
  const completed = new Set(state.completed);
  const cursor = new Date(`${today}T12:00:00`);
  if (!completed.has(today)) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (completed.has(dateKey(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function formatLongDate(date = new Date()) {
  return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date);
}

function formatShortDate(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'short' }).format(new Date(year, month - 1, day));
}

function formatClock(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function icon(name) {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    spark: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/>',
    mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M12 17v5M8 22h8"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

function playBell() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
  } catch {
    // Ignora caso áudio esteja bloqueado
  }
}

function updatePomodoroDom() {
  const clockEl = document.querySelector('#pomodoro-clock');
  const badgeEl = document.querySelector('#pomodoro-phase');
  const toggleBtn = document.querySelector('[data-action="timer-toggle"]');
  if (clockEl) clockEl.textContent = formatClock(pomodoro.secondsLeft);
  if (badgeEl) {
    badgeEl.textContent = pomodoro.phase === 'focus' ? 'Foco ativo' : 'Pausa curta';
    badgeEl.classList.toggle('is-break', pomodoro.phase === 'break');
  }
  if (toggleBtn) toggleBtn.textContent = pomodoro.running ? 'Pausar' : 'Iniciar';
}

function togglePomodoro() {
  if (pomodoro.running) {
    clearInterval(pomodoro.intervalId);
    pomodoro.running = false;
    updatePomodoroDom();
    return;
  }

  pomodoro.running = true;
  updatePomodoroDom();
  pomodoro.intervalId = setInterval(() => {
    if (pomodoro.secondsLeft > 0) {
      pomodoro.secondsLeft -= 1;
      updatePomodoroDom();
      return;
    }

    clearInterval(pomodoro.intervalId);
    pomodoro.running = false;
    playBell();

    if (pomodoro.phase === 'focus') {
      pomodoro.phase = 'break';
      pomodoro.secondsLeft = pomodoro.breakMinutes * 60;
      showToast('Ciclo de foco concluído! Agora explique o que aprendeu ou faça uma pausa de 5 min.');
    } else {
      pomodoro.phase = 'focus';
      pomodoro.secondsLeft = pomodoro.focusMinutes * 60;
      showToast('Pausa concluída! Pronto para o próximo ciclo.');
    }
    updatePomodoroDom();
  }, 1000);
}

function setPomodoroPreset(minutes) {
  clearInterval(pomodoro.intervalId);
  pomodoro.running = false;
  pomodoro.focusMinutes = minutes;
  pomodoro.breakMinutes = minutes >= 45 ? 10 : 5;
  pomodoro.phase = 'focus';
  pomodoro.secondsLeft = minutes * 60;
  render();
}

function resetPomodoro() {
  clearInterval(pomodoro.intervalId);
  pomodoro.running = false;
  pomodoro.secondsLeft = (pomodoro.phase === 'focus' ? pomodoro.focusMinutes : pomodoro.breakMinutes) * 60;
  updatePomodoroDom();
}

function toggleVoiceRecording(notesKey) {
  if (!SpeechRecognition) {
    showToast('Seu navegador não suporta transcrição por voz. Use Chrome ou Edge para gravar.');
    return;
  }

  if (isRecording && recognition) {
    recognition.stop();
    return;
  }

  recordingNotesKey = notesKey;
  interimSpeechText = '';
  recognition = new SpeechRecognition();
  recognition.lang = 'pt-BR';
  recognition.continuous = true;
  recognition.interimResults = true;

  recognition.onstart = () => {
    isRecording = true;
    render();
    showToast('Microfone ligado. Fale com suas palavras o que você aprendeu!');
  };

  recognition.onresult = (event) => {
    let finalChunk = '';
    let interimChunk = '';

    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        finalChunk += transcript + ' ';
      } else {
        interimChunk += transcript;
      }
    }

    if (finalChunk.trim()) {
      if (recordingNotesKey?.startsWith('book-')) {
        const bookId = recordingNotesKey.slice(5);
        const book = books.find((b) => b.id === bookId);
        if (book) {
          const currentText = book.summary || '';
          const separator = currentText && !currentText.endsWith(' ') && !currentText.endsWith('\n') ? ' ' : '';
          book.summary = (currentText + separator + finalChunk.trim()).trimStart();
          saveBooks();
          const textarea = document.querySelector('#book-summary-input');
          if (textarea) textarea.value = book.summary;
        }
      } else {
        const currentText = state.notes[recordingNotesKey] || '';
        const separator = currentText && !currentText.endsWith(' ') && !currentText.endsWith('\n') ? ' ' : '';
        state.notes[recordingNotesKey] = (currentText + separator + finalChunk.trim()).trimStart();
        saveState();
        const textarea = document.querySelector('#topic-notes, #library-topic-notes');
        if (textarea) textarea.value = state.notes[recordingNotesKey];
      }
    }

    interimSpeechText = interimChunk;
    const interimEl = document.querySelector('#interim-transcript');
    if (interimEl) {
      interimEl.textContent = interimChunk ? `Ouvindo: "${interimChunk}"` : '';
    }
  };

  recognition.onerror = (event) => {
    const msg =
      event.error === 'not-allowed'
        ? 'Permissão do microfone negada no navegador.'
        : 'Não foi possível capturar o áudio. Tente novamente.';
    showToast(msg);
  };

  recognition.onend = () => {
    isRecording = false;
    interimSpeechText = '';
    render();
  };

  recognition.start();
}

async function evaluateExplanation(topic, notesKey) {
  if (isEvaluating) return;
  const explanation = (state.notes[notesKey] || '').trim();
  if (explanation.length < 10) {
    showToast('Fale ou escreva pelo menos uma frase sobre o que você aprendeu antes de avaliar.');
    return;
  }
  if (!aiStatus.aiConfigured) {
    showToast('Configure GEMINI_API_KEY (ou GROQ_API_KEY) no .env para receber feedback da IA.');
    return;
  }

  isEvaluating = true;
  render();

  try {
    const res = await fetch('/api/topics/feedback', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        title: topic.title,
        category: topic.category,
        keyPoints: topic.points,
        explanation
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Erro ao avaliar explicação.');
    feedbackByTopic[notesKey] = data;
  } catch (error) {
    showToast(error.message || 'Não foi possível avaliar agora.');
  } finally {
    isEvaluating = false;
    render();
  }
}

function normalizeTopic(data) {
  if (!data || typeof data !== 'object') return null;
  const wordObj = data.word_of_the_day || { word: data.word, meaning: data.meaning };
  const summary = Array.isArray(data.summary)
    ? data.summary
    : String(data.summary || '').split(/\n\s*\n/).filter(Boolean);
  const points = Array.isArray(data.key_points)
    ? data.key_points
    : Array.isArray(data.points)
      ? data.points
      : [];

  if (
    typeof data.category !== 'string' ||
    typeof data.title !== 'string' ||
    !summary.length ||
    !points.length ||
    typeof wordObj?.word !== 'string' ||
    typeof wordObj?.meaning !== 'string' ||
    typeof (data.practical_challenge || data.challenge) !== 'string'
  ) {
    return null;
  }

  return {
    id: data.id || `ai-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    category: data.category,
    title: data.title,
    summary,
    points,
    word: wordObj.word,
    meaning: wordObj.meaning,
    challenge: data.practical_challenge || data.challenge,
    duration: data.duration || '8 min'
  };
}

function addTopicToLibrary(topic) {
  const normalized = normalizeTopic(topic);
  if (!normalized) return null;
  generatedTopics = mergeTopics([normalized], generatedTopics);
  saveGeneratedTopics(generatedTopics);
  topics = mergeTopics(generatedTopics, seedTopics);
  return normalized;
}

function updateAiBadge() {
  const badge = document.querySelector('#ai-status-badge');
  if (!badge) return;
  if (aiStatus.aiConfigured) {
    const label = aiStatus.aiProvider === 'gemini' ? 'IA ativa · Gemini' : 'IA ativa · Groq';
    badge.textContent = label;
    badge.classList.add('is-ready');
    badge.title = `Modelo: ${aiStatus.aiModel || 'padrão'}`;
  } else {
    badge.textContent = 'Modo local';
    badge.classList.remove('is-ready');
    badge.title = 'Configure GEMINI_API_KEY ou GROQ_API_KEY no .env para gerar novos assuntos';
  }
}

async function loadInitialData() {
  try {
    const [statusRes, areasRes, topicsRes, progressRes, booksRes] = await Promise.all([
      fetch('/api/status').catch(() => null),
      fetch('/api/areas').catch(() => null),
      fetch('/api/topics').catch(() => null),
      fetch('/api/progress').catch(() => null),
      fetch('/api/books').catch(() => null)
    ]);

    if (statusRes?.ok) {
      aiStatus = await statusRes.json();
      updateAiBadge();
    }

    if (areasRes?.ok) {
      const areasData = await areasRes.json();
      if (Array.isArray(areasData.areas) && areasData.areas.length) {
        knowledgeAreas = areasData.areas;
      }
    }

    if (topicsRes?.ok) {
      const topicsData = await topicsRes.json();
      if (Array.isArray(topicsData.topics)) {
        for (const item of topicsData.topics) {
          addTopicToLibrary(item);
        }
      }
    }

    if (progressRes?.ok) {
      const remoteProgress = await progressRes.json();
      if (Array.isArray(remoteProgress.completed)) {
        state.completed = Array.from(new Set([...state.completed, ...remoteProgress.completed]));
      }
      if (remoteProgress.notes && typeof remoteProgress.notes === 'object') {
        state.notes = { ...remoteProgress.notes, ...state.notes };
      }
      localStorage.setItem(storeKey, JSON.stringify(state));
    }

    if (booksRes?.ok) {
      const remoteBooks = await booksRes.json();
      if (Array.isArray(remoteBooks.books) && remoteBooks.books.length && !books.length) {
        books = remoteBooks.books;
        selectedBookId = books[0]?.id || null;
        localStorage.setItem(booksKey, JSON.stringify(books));
      }
    }

    if (aiStatus.dailyTopicReady) {
      const dailyRes = await fetch(`/api/daily-topic?date=${encodeURIComponent(today)}`);
      if (dailyRes.ok) {
        const fetched = addTopicToLibrary(await dailyRes.json());
        if (fetched) dailyTopic = fetched;
      }
    }

    render();
  } catch {
    // O app continua funcionando normalmente com temas locais.
  }
}

async function suggestNewTopic({ area = selectedSuggestArea, customTopic = customSuggestInput, setAsToday = false, openAfter = false } = {}) {
  if (isGenerating) return;

  if (!aiStatus.aiConfigured) {
    const others = topics.filter((t) => t.title !== dailyTopic.title);
    if (others.length && setAsToday) {
      dailyTopic = others[Math.floor(Math.random() * others.length)];
      render();
      showToast('Modo local: tema alternado. Configure GEMINI_API_KEY no .env para gerar inéditos.');
    } else {
      showToast('Configure GEMINI_API_KEY (ou GROQ_API_KEY) no .env para gerar novos assuntos com IA.');
    }
    return;
  }

  isGenerating = true;
  render();

  try {
    const response = await fetch('/api/topics/suggest', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        area: area === 'Aleatória' ? '' : area,
        customTopic: customTopic.trim(),
        excludeTitles: topics.map((t) => t.title),
        setAsToday,
        date: today
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || 'Falha ao gerar novo assunto.');
    }

    const saved = addTopicToLibrary(data);
    if (!saved) throw new Error('Resposta inválida da IA.');

    if (setAsToday) {
      dailyTopic = saved;
    }
    if (openAfter) {
      selectedTopicId = saved.id;
      activeView = 'topic';
    }
    customSuggestInput = '';
    showToast(`Novo assunto gerado: ${saved.title}`);
  } catch (error) {
    showToast(error.message || 'Não foi possível gerar um novo assunto.');
  } finally {
    isGenerating = false;
    render();
  }
}

function weekBars() {
  const start = new Date();
  start.setDate(start.getDate() - start.getDay());
  return weekdays.map((label, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = dateKey(date);
    const done = state.completed.includes(key);
    const isToday = key === today;
    const height = done ? 43 + (index % 3) * 9 : isToday ? 21 : 12;
    return `<div class="day-column" aria-label="${label}${done ? ', concluído' : ''}"><span class="day-bar${done ? ' is-done' : ''}${isToday ? ' is-today' : ''}" style="height:${height}%"></span><span>${label}</span></div>`;
  }).join('');
}

function pomodoroHtml() {
  return `
    <section class="study-method-panel" aria-label="Método de estudo Pomodoro">
      <div class="pomodoro-top">
        <div class="pomodoro-info">
          <div>
            <span id="pomodoro-phase" class="timer-badge${pomodoro.phase === 'break' ? ' is-break' : ''}">
              ${pomodoro.phase === 'focus' ? 'Foco ativo' : 'Pausa curta'}
            </span>
            <div id="pomodoro-clock" class="timer-clock">${formatClock(pomodoro.secondsLeft)}</div>
          </div>
          <div class="pomodoro-controls">
            ${[15, 25, 50]
              .map(
                (min) =>
                  `<button class="preset-btn${pomodoro.focusMinutes === min ? ' is-selected' : ''}" data-pomodoro-preset="${min}">${min} min</button>`
              )
              .join('')}
          </div>
        </div>
        <div class="pomodoro-controls">
          <button class="timer-btn" data-action="timer-toggle">${pomodoro.running ? 'Pausar' : 'Iniciar'}</button>
          <button class="timer-btn-secondary" data-action="timer-reset">Reiniciar</button>
        </div>
      </div>
      <div class="study-steps">
        <div class="study-step"><strong>1. Leitura ativa</strong>Leia o mapa e identifique os 3 pontos centrais sem pressa.</div>
        <div class="study-step"><strong>2. Prática rápida</strong>Resolva o desafio proposto antes do fim do timer.</div>
        <div class="study-step"><strong>3. Técnica Feynman</strong>Ao terminar, use o microfone abaixo e explique com suas palavras.</div>
      </div>
    </section>
  `;
}

function notesAndVoiceHtml(notesKey, textareaId) {
  const feedback = feedbackByTopic[notesKey];
  return `
    <section class="notes-section">
      <div class="notes-header">
        <div>
          <div class="eyebrow">RECALL ATIVO · FALE OU ESCREVA</div>
          <h2>Explique o que você aprendeu</h2>
        </div>
        <div class="voice-actions">
          <button class="mic-button${isRecording && recordingNotesKey === notesKey ? ' is-recording' : ''}" data-action="toggle-voice" data-notes-key="${escapeHtml(notesKey)}">
            ${icon('mic')} ${isRecording && recordingNotesKey === notesKey ? 'Parar gravação' : 'Falar explicação'}
          </button>
          <button class="timer-btn-secondary" data-action="evaluate-feynman" data-notes-key="${escapeHtml(notesKey)}" ${isEvaluating ? 'disabled' : ''}>
            ${isEvaluating ? 'Avaliando…' : 'Avaliar com IA'}
          </button>
        </div>
      </div>
      <textarea id="${textareaId}" class="notes-input" placeholder="Clique em 'Falar explicação' para transcrever sua voz ao vivo, ou escreva aqui o que ficou com você…" aria-label="Explicação sobre o que aprendeu">${escapeHtml(state.notes[notesKey] || '')}</textarea>
      <div id="interim-transcript" class="interim-transcript">${interimSpeechText ? `Ouvindo: "${escapeHtml(interimSpeechText)}"` : ''}</div>
      <div class="notes-footer"><span>Suas notas e transcrições ficam salvas automaticamente.</span><span id="notes-status">Salvo automaticamente</span></div>
      ${
        feedback
          ? `<div class="ai-feedback-box">
              <div><strong>O que você mandou bem:</strong> ${escapeHtml(feedback.strengths)}</div>
              <div><strong>Para reforçar:</strong> ${escapeHtml(feedback.gap)}</div>
              <div><strong>Pergunta para fixar:</strong> ${escapeHtml(feedback.follow_up)}</div>
            </div>`
          : ''
      }
    </section>
  `;
}

function suggestCardHtml(context) {
  const areaOptions = ['Aleatória', ...knowledgeAreas]
    .map((area) => `<option value="${escapeHtml(area)}"${area === selectedSuggestArea ? ' selected' : ''}>${escapeHtml(area === 'Aleatória' ? 'Qualquer área (Aleatório)' : area)}</option>`)
    .join('');

  return `
    <section class="suggest-card" aria-label="Explorar novos assuntos com IA">
      <div class="suggest-card-head">
        <h3>Explorar novos assuntos</h3>
        <span>Escolha uma área do conhecimento ou digite qualquer tema para a IA criar uma lição inédita.</span>
      </div>
      <div class="suggest-controls">
        <select id="suggest-area" class="suggest-select" aria-label="Área do conhecimento">
          ${areaOptions}
        </select>
        <input id="suggest-custom" class="suggest-input" type="text" value="${escapeHtml(customSuggestInput)}" placeholder="Assunto específico (opcional, ex: Buracos negros)…" aria-label="Assunto específico opcional" />
        <button class="button-accent" data-action="${context === 'today' ? 'suggest-today' : 'suggest-library'}" ${isGenerating ? 'disabled' : ''}>
          ${icon('spark')} ${isGenerating ? 'Gerando assunto…' : 'Sugerir novo assunto'}
        </button>
      </div>
    </section>
  `;
}

function todayView() {
  const topic = dailyTopic;
  const done = state.completed.includes(today);
  return `
    <section class="welcome-row">
      <div><div class="eyebrow">${formatLongDate().toLocaleUpperCase('pt-BR')}</div><h1>Um pouco todos os dias.</h1><p>Uma ideia de cada vez. Seu repertório agradece.</p></div>
      <div class="week-note"><span class="week-note-mark">✳</span> Aprender também é um hábito</div>
    </section>
    <section class="dashboard-grid" aria-label="Tema de hoje e progresso">
      <article class="topic-hero">
        <div class="topic-meta"><span class="meta-dot"></span><span>TEMA DO DIA</span><span>·</span><span>${escapeHtml(topic.category)}</span></div>
        <h2>${escapeHtml(topic.title)}</h2>
        <p>${escapeHtml(topic.summary[0])}</p>
        <div class="hero-bottom">
          <span class="reading-time">Leitura de ${escapeHtml(topic.duration)} <span aria-hidden="true">·</span> ${topic.points.length} ideias-chave</span>
          <div class="hero-actions">
            <button class="button-ghost" data-action="reroll-today" ${isGenerating ? 'disabled' : ''}>${isGenerating ? 'Gerando…' : 'Outro assunto'}</button>
            ${done ? `<span class="hero-completed">${icon('check')} Feito por hoje</span>` : `<button class="button-primary" data-action="complete">Marcar como lido ${icon('arrow')}</button>`}
          </div>
        </div>
      </article>
      <aside class="progress-panel">
        <div class="panel-heading"><span>SUA CONSTÂNCIA</span><span class="more" aria-hidden="true">···</span></div>
        <div class="streak-number"><strong>${currentStreak()}</strong><span>${currentStreak() === 1 ? 'dia seguido' : 'dias seguidos'}</span></div>
        <div class="streak-caption">Cada sessão conta. Continue no seu ritmo.</div>
        <div class="week-bars" aria-label="Atividade nesta semana">${weekBars()}</div>
        <div class="daily-stat"><span>Temas concluídos</span><strong>${state.completed.length}</strong></div>
      </aside>
    </section>
    ${pomodoroHtml()}
    ${suggestCardHtml('today')}
    <section class="lesson-section" id="leitura">
      <div class="section-heading"><h2>O mapa de hoje</h2><span class="eyebrow">${escapeHtml(topic.duration.toUpperCase())} DE LEITURA</span></div>
      <div class="lesson-columns">
        <div class="lesson-summary">${topic.summary.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
        <div><h3 class="keypoints-title">Guarde estas ideias</h3><ul class="keypoint-list">${topic.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul></div>
      </div>
      <div class="study-extras">
        <article class="extra-block word-block"><div class="extra-label">PALAVRA DO DIA</div><h3>${escapeHtml(topic.word)}</h3><p>${escapeHtml(topic.meaning)}</p></article>
        <article class="extra-block"><div class="extra-label">UM PASSO ALÉM</div><h3>Seu desafio</h3><p>${escapeHtml(topic.challenge)}</p></article>
      </div>
    </section>
    ${notesAndVoiceHtml(today, 'topic-notes')}`;
}

function libraryView() {
  const categories = ['Todas', ...new Set(topics.map((topic) => topic.category))];
  if (!categories.includes(activeCategory)) activeCategory = 'Todas';
  return `<section class="page-heading"><div><div class="eyebrow">SEU REPERTÓRIO</div><h1>Biblioteca</h1><p>Ideias para explorar no seu tempo. Todos os temas sugeridos pela IA ficam salvos aqui.</p></div><label class="search-wrap">${icon('search')}<input class="search-input" id="library-search" type="search" placeholder="Buscar um tema…" aria-label="Buscar temas"></label></section>
    ${suggestCardHtml('library')}
    <div class="category-filters" aria-label="Filtrar por categoria">${categories.map((category) => `<button class="filter-button${category === activeCategory ? ' is-selected' : ''}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join('')}</div>
    <div id="library-results" class="library-list">${libraryItems('')}</div>`;
}

function libraryTopicView() {
  const topic = topics.find((item) => item.id === selectedTopicId) || topics[0];
  const topicKey = topic.id;
  const notesKey = `${topicKey}-notes`;
  const done = state.completed.includes(topicKey);
  return `<section class="page-heading"><div><button class="text-link" data-view="library">← Voltar à biblioteca</button><div class="eyebrow" style="margin-top:15px">${escapeHtml(topic.category)}</div><h1>${escapeHtml(topic.title)}</h1><p>Leitura de ${escapeHtml(topic.duration)}. Explore as ideias e guarde o que fizer sentido para você.</p></div>${done ? '<span class="hero-completed">Estudo concluído</span>' : `<button class="button-primary" data-action="complete-library">Marcar como concluído ${icon('check')}</button>`}</section>
    ${pomodoroHtml()}
    <section class="lesson-section"><div class="section-heading"><h2>Explore a ideia</h2><span class="eyebrow">${topic.points.length} PONTOS-CHAVE</span></div><div class="lesson-columns"><div class="lesson-summary">${topic.summary.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div><div><h3 class="keypoints-title">Guarde estas ideias</h3><ul class="keypoint-list">${topic.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul></div></div><div class="study-extras"><article class="extra-block word-block"><div class="extra-label">PALAVRA EM FOCO</div><h3>${escapeHtml(topic.word)}</h3><p>${escapeHtml(topic.meaning)}</p></article><article class="extra-block"><div class="extra-label">PARA PRATICAR</div><h3>Seu desafio</h3><p>${escapeHtml(topic.challenge)}</p></article></div></section>
    ${notesAndVoiceHtml(notesKey, 'library-topic-notes')}`;
}

function libraryItems(query) {
  const normalized = query.trim().toLocaleLowerCase('pt-BR');
  const filtered = topics.filter((topic) => {
    const matchesCategory = activeCategory === 'Todas' || topic.category === activeCategory;
    const matchesSearch = !normalized || `${topic.title} ${topic.category} ${topic.summary.join(' ')}`.toLocaleLowerCase('pt-BR').includes(normalized);
    return matchesCategory && matchesSearch;
  });
  if (!filtered.length) return '<div class="empty-state">Nenhum tema encontrado. Tente outra busca ou gere um novo assunto acima.</div>';
  return filtered.map((topic, index) => {
    const done = state.completed.includes(topic.id);
    const num = String(index + 1).padStart(2, '0');
    return `<article class="library-item"><div class="library-item-main"><span class="topic-number">${num}</span><div class="library-copy"><div class="library-category">${escapeHtml(topic.category)}</div><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(topic.summary[0])}</p></div></div><div class="library-item-side"><span class="library-status${done ? ' is-done' : ''}">${done ? 'Concluído' : escapeHtml(topic.duration)}</span><button class="arrow-button" data-open-topic="${escapeHtml(topic.id)}" aria-label="Abrir ${escapeHtml(topic.title)}">${icon('arrow')}</button></div></article>`;
  }).join('');
}

function booksView() {
  const activeBook = books.find((b) => b.id === selectedBookId) || books[0] || null;
  if (activeBook && !selectedBookId) selectedBookId = activeBook.id;

  const listHtml = books.length
    ? books.map((book) => {
        const total = Math.max(1, Number(book.totalPages) || 1);
        const current = Math.min(total, Math.max(0, Number(book.currentPage) || 0));
        const pct = book.totalPages ? Math.round((current / total) * 100) : 0;
        const isSelected = activeBook && book.id === activeBook.id;
        return `
          <button class="book-card${isSelected ? ' is-selected' : ''}" data-select-book="${escapeHtml(book.id)}">
            <div class="book-card-top">
              <span class="book-status${book.finished ? ' is-finished' : ''}">${book.finished ? 'Concluído' : 'Lendo agora'}</span>
              ${book.totalPages ? `<span class="book-author">${pct}%</span>` : ''}
            </div>
            <h3>${escapeHtml(book.title)}</h3>
            <div class="book-author">${escapeHtml(book.author || 'Autor não informado')}</div>
            ${book.totalPages ? `<div class="book-progress-track"><div class="book-progress-fill" style="width:${pct}%"></div></div>
            <div class="book-pages-meta"><span>Pág. ${current} de ${total}</span><span>${book.summary?.trim() ? 'Com resumo' : 'Sem resumo'}</span></div>` : ''}
          </button>
        `;
      }).join('')
    : '<div class="empty-state">Nenhum livro cadastrado ainda. Adicione acima o livro que você está lendo agora!</div>';

  const workspaceHtml = activeBook
    ? (() => {
        const bookVoiceKey = `book-${activeBook.id}`;
        const recordingThis = isRecording && recordingNotesKey === bookVoiceKey;
        return `
          <div class="book-workspace">
            <div class="book-workspace-head">
              <div>
                <div class="eyebrow">${activeBook.finished ? 'LEITURA CONCLUÍDA' : 'LENDO NO MOMENTO'}</div>
                <h2>${escapeHtml(activeBook.title)}</h2>
                <div class="book-author">${escapeHtml(activeBook.author || 'Autor não informado')}</div>
              </div>
              <div class="voice-actions">
                <button class="timer-btn-secondary" data-action="toggle-book-finished" data-book-id="${escapeHtml(activeBook.id)}">
                  ${activeBook.finished ? 'Reabrir leitura' : 'Marcar como concluído'}
                </button>
                <button class="timer-btn-secondary" data-action="delete-book" data-book-id="${escapeHtml(activeBook.id)}">Excluir</button>
              </div>
            </div>
            <div class="book-page-editor">
              <label for="book-current-page">Página atual:</label>
              <input id="book-current-page" class="book-page-input" type="number" min="0" value="${Number(activeBook.currentPage) || 0}" data-book-id="${escapeHtml(activeBook.id)}" />
              <span>de ${Number(activeBook.totalPages) || '—'} páginas</span>
            </div>
            <div class="notes-section" style="margin-top:20px">
              <div class="notes-header">
                <div>
                  <div class="eyebrow">RESUMO DO LIVRO · FALE OU DIGITE</div>
                  <h2 style="font-size:20px">O que você entendeu desta leitura</h2>
                </div>
                <button class="mic-button${recordingThis ? ' is-recording' : ''}" data-action="toggle-voice" data-notes-key="${escapeHtml(bookVoiceKey)}">
                  ${icon('mic')} ${recordingThis ? 'Parar gravação' : 'Falar resumo'}
                </button>
              </div>
              <textarea id="book-summary-input" class="notes-input" style="min-height:160px" data-book-id="${escapeHtml(activeBook.id)}" placeholder="Clique em 'Falar resumo' para ditar com sua voz ou digite aqui os principais aprendizados do capítulo...">${escapeHtml(activeBook.summary || '')}</textarea>
              <div id="interim-transcript" class="interim-transcript">${interimSpeechText && recordingThis ? `Ouvindo: "${escapeHtml(interimSpeechText)}"` : ''}</div>
              <div class="notes-footer"><span>Resumo salvo automaticamente neste livro.</span><span id="book-notes-status">Salvo automaticamente</span></div>
            </div>
          </div>
        `;
      })()
    : '<div class="book-workspace"><div class="empty-state">Adicione ou selecione um livro ao lado para registrar seu progresso e fazer resumos falando ou digitando.</div></div>';

  return `
    <section class="page-heading">
      <div>
        <div class="eyebrow">ATIVIDADE À PARTE · LEITURA PESSOAL</div>
        <h1>Minhas leituras</h1>
        <p>Cadastre o livro que está lendo no momento, acompanhe as páginas e grave ou escreva seus resumos.</p>
      </div>
    </section>
    <form id="add-book-form" class="book-form">
      <input id="book-title-input" class="suggest-input" type="text" placeholder="Título do livro *" required aria-label="Título do livro" />
      <input id="book-author-input" class="suggest-input" type="text" placeholder="Autor (opcional)" aria-label="Autor do livro" />
      <input id="book-page-input" class="suggest-input" type="number" min="0" placeholder="Pág. atual" aria-label="Página atual" />
      <input id="book-total-input" class="suggest-input" type="number" min="1" placeholder="Total págs." aria-label="Total de páginas" />
      <button type="submit" class="button-accent">Adicionar livro</button>
    </form>
    <section class="books-layout">
      <div class="books-list">${listHtml}</div>
      ${workspaceHtml}
    </section>
  `;
}

function progressView() {
  const completedDates = new Set(state.completed.filter((key) => /^\d{4}-\d{2}-\d{2}$/.test(key)));
  const completedTopics = state.completed
    .filter((key) => !/^\d{4}-\d{2}-\d{2}$/.test(key))
    .map((id) => topics.find((t) => t.id === id))
    .filter(Boolean);

  const start = new Date();
  start.setDate(start.getDate() - 34);
  const cells = Array.from({ length: 35 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = dateKey(date);
    const isDone = completedDates.has(key);
    return `<div class="activity-cell${isDone ? ' is-done' : ''}${key === today ? ' is-today' : ''}" title="${formatShortDate(key)}${isDone ? ' · concluído' : ''}">${date.getDate()}</div>`;
  }).join('');
  const doneList = completedTopics.length
    ? completedTopics.map((topic) => `<div class="completed-entry"><span class="check-mark">${icon('check')}</span><div><strong>${escapeHtml(topic.title)}</strong><span>${escapeHtml(topic.category)}</span></div></div>`).join('')
    : '<div class="completed-empty">Os temas que você concluir na biblioteca aparecem aqui.</div>';

  return `<section class="page-heading"><div><div class="eyebrow">CADA DIA CONTA</div><h1>Seu progresso</h1><p>Uma visão tranquila do caminho que você está construindo, sessão por sessão.</p></div></section>
    <section class="stats-row"><article class="stat-card"><span>Temas concluídos</span><strong>${state.completed.length}</strong></article><article class="stat-card"><span>Sequência atual</span><strong>${currentStreak()} <small class="stat-unit">${currentStreak() === 1 ? 'dia' : 'dias'}</small></strong></article><article class="stat-card"><span>Notas no caderno</span><strong>${Object.values(state.notes).filter((note) => note.trim()).length}</strong></article></section>
    <section class="progress-layout"><div><h2 class="progress-section-title">Seu ritmo recente</h2><div class="activity-panel"><div class="eyebrow">ÚLTIMOS 35 DIAS</div><div class="activity-grid">${cells}</div><div class="activity-labels"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div><div class="activity-legend"><span class="legend-square"></span> Dia com estudo</div></div></div><div><h2 class="progress-section-title">Temas revisitados</h2><div class="completed-panel"><div class="completed-list">${doneList}</div></div></div></section>`;
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3000);
}

function render() {
  const container = document.querySelector('#app-main');
  const sectionName = { today: 'HOJE', library: 'BIBLIOTECA', books: 'MINHAS LEITURAS', progress: 'PROGRESSO', topic: 'LEITURA' }[activeView];
  document.querySelector('#current-section').textContent = sectionName;
  document.querySelectorAll('[data-view]').forEach((link) => {
    const selected = link.dataset.view === (activeView === 'topic' ? 'library' : activeView);
    link.classList.toggle('is-active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#sidebar-streak').textContent = `${currentStreak()} ${currentStreak() === 1 ? 'dia' : 'dias'}`;
  container.innerHTML = activeView === 'today' ? todayView() : activeView === 'library' ? libraryView() : activeView === 'books' ? booksView() : activeView === 'topic' ? libraryTopicView() : progressView();
}

document.querySelector('#today-date').textContent = formatLongDate();
render();
loadInitialData();

document.addEventListener('click', (event) => {
  const viewLink = event.target.closest('[data-view]');
  if (viewLink) {
    event.preventDefault();
    activeView = viewLink.dataset.view;
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const categoryButton = event.target.closest('[data-category]');
  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    document.querySelectorAll('[data-category]').forEach((button) => button.classList.toggle('is-selected', button === categoryButton));
    const search = document.querySelector('#library-search');
    document.querySelector('#library-results').innerHTML = libraryItems(search ? search.value : '');
    return;
  }
  const presetBtn = event.target.closest('[data-pomodoro-preset]');
  if (presetBtn) {
    setPomodoroPreset(Number(presetBtn.dataset.pomodoroPreset));
    return;
  }
  if (event.target.closest('[data-action="timer-toggle"]')) {
    togglePomodoro();
    return;
  }
  if (event.target.closest('[data-action="timer-reset"]')) {
    resetPomodoro();
    return;
  }
  const voiceBtn = event.target.closest('[data-action="toggle-voice"]');
  if (voiceBtn) {
    toggleVoiceRecording(voiceBtn.dataset.notesKey);
    return;
  }
  const evalBtn = event.target.closest('[data-action="evaluate-feynman"]');
  if (evalBtn) {
    const notesKey = evalBtn.dataset.notesKey;
    const topic = activeView === 'topic'
      ? (topics.find((item) => item.id === selectedTopicId) || topics[0])
      : dailyTopic;
    evaluateExplanation(topic, notesKey);
    return;
  }
  if (event.target.closest('[data-action="complete"]')) {
    if (!state.completed.includes(today)) state.completed.push(today);
    saveState();
    render();
    showToast('Estudo concluído. Até a próxima sessão!');
    return;
  }
  if (event.target.closest('[data-action="reroll-today"]')) {
    suggestNewTopic({ area: 'Aleatória', customTopic: '', setAsToday: true });
    return;
  }
  if (event.target.closest('[data-action="suggest-today"]')) {
    suggestNewTopic({ area: selectedSuggestArea, customTopic: customSuggestInput, setAsToday: true });
    return;
  }
  if (event.target.closest('[data-action="suggest-library"]')) {
    suggestNewTopic({ area: selectedSuggestArea, customTopic: customSuggestInput, setAsToday: false, openAfter: true });
    return;
  }
  const openButton = event.target.closest('[data-open-topic]');
  if (openButton) {
    selectedTopicId = openButton.dataset.openTopic;
    activeView = 'topic';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const selectBookBtn = event.target.closest('[data-select-book]');
  if (selectBookBtn) {
    selectedBookId = selectBookBtn.dataset.selectBook;
    render();
    return;
  }
  const toggleBookBtn = event.target.closest('[data-action="toggle-book-finished"]');
  if (toggleBookBtn) {
    const book = books.find((b) => b.id === toggleBookBtn.dataset.bookId);
    if (book) {
      book.finished = !book.finished;
      if (book.finished && book.totalPages) book.currentPage = book.totalPages;
      saveBooks();
      render();
      showToast(book.finished ? 'Parabéns por concluir a leitura!' : 'Leitura reaberta.');
    }
    return;
  }
  const deleteBookBtn = event.target.closest('[data-action="delete-book"]');
  if (deleteBookBtn) {
    books = books.filter((b) => b.id !== deleteBookBtn.dataset.bookId);
    selectedBookId = books[0]?.id || null;
    saveBooks();
    render();
    showToast('Livro removido.');
    return;
  }
  if (event.target.closest('[data-action="complete-library"]')) {
    const topicKey = selectedTopicId;
    if (!state.completed.includes(topicKey)) state.completed.push(topicKey);
    saveState();
    render();
    showToast('Tema registrado no seu progresso.');
  }
});

document.addEventListener('change', (event) => {
  if (event.target.id === 'suggest-area') {
    selectedSuggestArea = event.target.value;
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'suggest-custom') {
    customSuggestInput = event.target.value;
  }
  if (event.target.id === 'topic-notes' || event.target.id === 'library-topic-notes') {
    const notesKey = event.target.id === 'topic-notes' ? today : `${selectedTopicId}-notes`;
    state.notes[notesKey] = event.target.value;
    saveState();
    const status = document.querySelector('#notes-status');
    if (status) status.textContent = 'Salvando…';
    clearTimeout(event.target.saveTimer);
    event.target.saveTimer = setTimeout(() => {
      const currentStatus = document.querySelector('#notes-status');
      if (currentStatus) currentStatus.textContent = 'Salvo automaticamente';
    }, 350);
  }
  if (event.target.id === 'book-summary-input') {
    const book = books.find((b) => b.id === event.target.dataset.bookId);
    if (book) {
      book.summary = event.target.value;
      saveBooks();
      const status = document.querySelector('#book-notes-status');
      if (status) status.textContent = 'Salvando…';
      clearTimeout(event.target.saveTimer);
      event.target.saveTimer = setTimeout(() => {
        const s = document.querySelector('#book-notes-status');
        if (s) s.textContent = 'Salvo automaticamente';
      }, 350);
    }
  }
  if (event.target.id === 'book-current-page') {
    const book = books.find((b) => b.id === event.target.dataset.bookId);
    if (book) {
      book.currentPage = Math.max(0, Number(event.target.value) || 0);
      saveBooks();
    }
  }
  if (event.target.id === 'library-search') {
    document.querySelector('#library-results').innerHTML = libraryItems(event.target.value);
  }
});

document.addEventListener('submit', (event) => {
  if (event.target.id === 'add-book-form') {
    event.preventDefault();
    const title = document.querySelector('#book-title-input')?.value.trim();
    if (!title) return;
    const author = document.querySelector('#book-author-input')?.value.trim() || '';
    const currentPage = Number(document.querySelector('#book-page-input')?.value) || 0;
    const totalPages = Number(document.querySelector('#book-total-input')?.value) || 0;
    const newBook = {
      id: `b-${Date.now()}`,
      title,
      author,
      currentPage,
      totalPages,
      finished: false,
      summary: ''
    };
    books.unshift(newBook);
    selectedBookId = newBook.id;
    saveBooks();
    render();
    showToast(`Livro adicionado: ${title}`);
  }
});
