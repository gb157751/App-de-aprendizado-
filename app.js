const topics = [
  {
    category: 'Engenharia de Software', title: 'Inversão de dependência',
    summary: [
      'Uma boa arquitetura faz as partes mais importantes do sistema dependerem de ideias estáveis, não de ferramentas específicas. A regra é simples: os detalhes devem se adaptar às regras de negócio, e não o contrário.',
      'Com interfaces no lugar de implementações concretas, trocar um banco de dados ou serviço externo deixa de exigir mudanças em toda a aplicação. O resultado é um código mais fácil de testar, manter e evoluir.'
    ],
    points: ['Módulos de alto nível não devem depender de detalhes de baixo nível.', 'Abstrações pertencem ao centro das regras de negócio.', 'Injeção de dependência é uma técnica; inversão de dependência é um princípio.'],
    word: 'Desacoplamento', meaning: 'Separação entre componentes para que mudanças em um não se propaguem desnecessariamente aos outros.',
    challenge: 'Escolha uma classe do seu projeto que instancia um serviço diretamente. Faça-a receber uma abstração em vez da implementação concreta.', duration: '8 min'
  },
  {
    category: 'Filosofia', title: 'O que significa viver bem?',
    summary: [
      'Para Aristóteles, felicidade não era um estado de euforia passageira, mas uma atividade: viver de acordo com aquilo que temos de melhor. Essa ideia, chamada eudaimonia, une propósito, caráter e prática cotidiana.',
      'A virtude também não aparece pronta. Ela se forma pelo hábito, como uma habilidade que amadurece com exercício e reflexão. Uma vida boa, nessa perspectiva, é construída escolha após escolha.'
    ],
    points: ['Eudaimonia descreve uma vida plena, não apenas prazer imediato.', 'Virtudes se desenvolvem com prática consistente.', 'O contexto importa: equilíbrio é encontrado por julgamento, não por uma fórmula.'],
    word: 'Eudaimonia', meaning: 'Conceito grego de florescimento humano ou vida vivida plenamente.',
    challenge: 'Pense em uma escolha recente. Qual virtude você gostaria de ter praticado mais naquela situação?', duration: '7 min'
  },
  {
    category: 'Matemática', title: 'A intuição por trás dos limites',
    summary: [
      'Um limite descreve o valor para o qual uma função se aproxima quando a entrada chega perto de determinado ponto. Isso é diferente de simplesmente perguntar o que acontece exatamente naquele ponto.',
      'Essa distinção permite estudar fenômenos com descontinuidades e fundamenta conceitos centrais do cálculo, como derivadas e integrais. A ideia essencial é controlar a aproximação com precisão cada vez maior.'
    ],
    points: ['O comportamento próximo a um ponto pode diferir do valor no próprio ponto.', 'Limites laterais ajudam a identificar descontinuidades.', 'Derivadas podem ser definidas como limites de taxas de variação.'],
    word: 'Convergência', meaning: 'Aproximação progressiva de uma sequência ou função a um valor determinado.',
    challenge: 'Desenhe uma função com um buraco em x = 2, mas cujo limite quando x se aproxima de 2 seja 4.', duration: '9 min'
  },
  {
    category: 'Vocabulário', title: 'Precisão também é clareza',
    summary: [
      'Palavras próximas podem carregar intenções distintas. “Eficaz” descreve aquilo que alcança o efeito desejado; “eficiente” acrescenta a relação entre resultado e recursos utilizados.',
      'Escolher o termo exato economiza explicações e evita ambiguidades. Em textos técnicos, essa precisão torna argumentos mais confiáveis e decisões mais fáceis de discutir.'
    ],
    points: ['Eficácia mede o alcance do objetivo.', 'Eficiência considera o uso de recursos para alcançá-lo.', 'Um processo pode ser eficaz sem ser eficiente, e vice-versa.'],
    word: 'Conciso', meaning: 'Que comunica muito com poucas palavras, sem perder o essencial.',
    challenge: 'Reescreva uma mensagem recente em metade das palavras, preservando a ideia principal.', duration: '5 min'
  },
  {
    category: 'História Geral', title: 'A invenção da imprensa',
    summary: [
      'No século XV, Johannes Gutenberg aperfeiçoou na Europa um sistema de tipos móveis metálicos que permitia reproduzir textos em escala. A técnica reduziu o custo de cópia e acelerou a circulação de ideias.',
      'A imprensa não criou sozinha a transformação cultural que veio depois, mas ampliou o alcance de livros, debates religiosos e descobertas científicas. Foi uma nova infraestrutura para compartilhar conhecimento.'
    ],
    points: ['Tipos móveis tornaram a reprodução de páginas mais rápida e consistente.', 'Redes comerciais ajudaram a espalhar a tecnologia pela Europa.', 'A circulação ampliada de textos mudou educação, religião e ciência.'],
    word: 'Tipografia', meaning: 'Técnica e arte de organizar letras e texto para torná-los legíveis e expressivos.',
    challenge: 'Escolha uma ideia que você aprendeu recentemente e explique-a em três frases para alguém de outra área.', duration: '8 min'
  },
  {
    category: 'Biografias', title: 'Ada Lovelace e a imaginação computacional',
    summary: [
      'No século XIX, Ada Lovelace estudou a máquina analítica projetada por Charles Babbage. Em suas notas sobre o equipamento, descreveu um método para calcular números de Bernoulli, frequentemente reconhecido como um dos primeiros algoritmos destinados a uma máquina.',
      'Mais do que prever cálculos automáticos, Lovelace imaginou que máquinas poderiam manipular símbolos e criar música a partir de regras. Sua visão conectou rigor matemático e criatividade muito antes da computação moderna.'
    ],
    points: ['Suas notas foram mais extensas do que a tradução que as originou.', 'Ela diferenciava calcular números de representar outras formas de informação.', 'Sua história mostra o valor de pensar além do uso imediato de uma tecnologia.'],
    word: 'Algoritmo', meaning: 'Conjunto finito e ordenado de instruções para resolver um problema ou realizar uma tarefa.',
    challenge: 'Escreva os passos, sem pular nenhum, para uma máquina preparar sua bebida favorita.', duration: '7 min'
  }
];

const weekdays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const storeKey = 'ritmo-study-state-v1';
const dateKey = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
const today = dateKey();
const dailyTopicIndex = new Date().getDay();
let dailyTopic = topics[dailyTopicIndex];
let state = loadState();
let activeView = 'today';
let activeCategory = 'Todas';
let selectedLibraryTopic = 0;
let toastTimer;

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) || '{}');
    return { completed: saved.completed || [], notes: saved.notes || {} };
  } catch {
    return { completed: [], notes: {} };
  }
}

function saveState() {
  try { localStorage.setItem(storeKey, JSON.stringify(state)); } catch { showToast('Não foi possível salvar neste navegador.'); }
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

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function icon(name) {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
}

function normalizeDailyTopic(data) {
  const word = data.word_of_the_day;
  const summary = Array.isArray(data.summary)
    ? data.summary
    : String(data.summary || '').split(/\n\s*\n/).filter(Boolean);

  if (
    typeof data.category !== 'string' ||
    typeof data.title !== 'string' ||
    !summary.length ||
    !Array.isArray(data.key_points) ||
    typeof word?.word !== 'string' ||
    typeof word?.meaning !== 'string' ||
    typeof data.practical_challenge !== 'string'
  ) {
    throw new Error('Tema diário inválido.');
  }

  return {
    category: data.category,
    title: data.title,
    summary,
    points: data.key_points,
    word: word.word,
    meaning: word.meaning,
    challenge: data.practical_challenge,
    duration: data.duration || '8 min'
  };
}

async function loadDailyTopic() {
  try {
    const statusResponse = await fetch('/api/status');
    if (!statusResponse.ok || !(await statusResponse.json()).dailyTopicReady) return;

    const response = await fetch('/api/daily-topic');
    if (!response.ok) return;
    dailyTopic = normalizeDailyTopic(await response.json());
    if (activeView === 'today') render();
  } catch {
    // O app continua usando os temas locais quando aberto sem servidor.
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
        <div class="hero-bottom"><span class="reading-time">Leitura de ${topic.duration} <span aria-hidden="true">·</span> ${topic.points.length} ideias-chave</span>
          ${done ? `<span class="hero-completed">${icon('check')} Feito por hoje</span>` : `<button class="button-primary" data-action="complete">Marcar como lido ${icon('arrow')}</button>`}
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
    <section class="lesson-section" id="leitura">
      <div class="section-heading"><h2>O mapa de hoje</h2><span class="eyebrow">${topic.duration.toUpperCase()} DE LEITURA</span></div>
      <div class="lesson-columns">
        <div class="lesson-summary">${topic.summary.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div>
        <div><h3 class="keypoints-title">Guarde estas ideias</h3><ul class="keypoint-list">${topic.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul></div>
      </div>
      <div class="study-extras">
        <article class="extra-block word-block"><div class="extra-label">PALAVRA DO DIA</div><h3>${escapeHtml(topic.word)}</h3><p>${escapeHtml(topic.meaning)}</p></article>
        <article class="extra-block"><div class="extra-label">UM PASSO ALÉM</div><h3>Seu desafio</h3><p>${escapeHtml(topic.challenge)}</p></article>
      </div>
    </section>
    <section class="notes-section"><div class="eyebrow">ANOTAÇÕES PESSOAIS</div><h2>O que ficou com você?</h2><textarea id="topic-notes" class="notes-input" placeholder="Registre uma ideia, uma pergunta ou algo para revisitar depois…" aria-label="Anotações sobre o tema de hoje">${escapeHtml(state.notes[today] || '')}</textarea><div class="notes-footer"><span>Suas notas ficam salvas neste dispositivo.</span><span id="notes-status">Salvo automaticamente</span></div></section>`;
}

function libraryView() {
  const categories = ['Todas', ...new Set(topics.map((topic) => topic.category))];
  return `<section class="page-heading"><div><div class="eyebrow">SEU REPERTÓRIO</div><h1>Biblioteca</h1><p>Ideias para explorar no seu tempo. Volte a um tema sempre que quiser.</p></div><label class="search-wrap">${icon('search')}<input class="search-input" id="library-search" type="search" placeholder="Buscar um tema…" aria-label="Buscar temas"></label></section>
    <div class="category-filters" aria-label="Filtrar por categoria">${categories.map((category) => `<button class="filter-button${category === activeCategory ? ' is-selected' : ''}" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`).join('')}</div>
    <div id="library-results" class="library-list">${libraryItems('')}</div>`;
}

function libraryTopicView() {
  const topic = topics[selectedLibraryTopic];
  const topicKey = `topic-${selectedLibraryTopic}`;
  const notesKey = `${topicKey}-notes`;
  const done = state.completed.includes(topicKey);
  return `<section class="page-heading"><div><button class="text-link" data-view="library">← Voltar à biblioteca</button><div class="eyebrow" style="margin-top:15px">${escapeHtml(topic.category)}</div><h1>${escapeHtml(topic.title)}</h1><p>Leitura de ${topic.duration}. Explore as ideias e guarde o que fizer sentido para você.</p></div>${done ? '<span class="hero-completed">Estudo concluído</span>' : `<button class="button-primary" data-action="complete-library">Marcar como concluído ${icon('check')}</button>`}</section>
    <section class="lesson-section"><div class="section-heading"><h2>Explore a ideia</h2><span class="eyebrow">${topic.points.length} PONTOS-CHAVE</span></div><div class="lesson-columns"><div class="lesson-summary">${topic.summary.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join('')}</div><div><h3 class="keypoints-title">Guarde estas ideias</h3><ul class="keypoint-list">${topic.points.map((point) => `<li>${escapeHtml(point)}</li>`).join('')}</ul></div></div><div class="study-extras"><article class="extra-block word-block"><div class="extra-label">PALAVRA EM FOCO</div><h3>${escapeHtml(topic.word)}</h3><p>${escapeHtml(topic.meaning)}</p></article><article class="extra-block"><div class="extra-label">PARA PRATICAR</div><h3>Seu desafio</h3><p>${escapeHtml(topic.challenge)}</p></article></div></section>
    <section class="notes-section"><div class="eyebrow">ANOTAÇÕES PESSOAIS</div><h2>O que ficou com você?</h2><textarea id="library-topic-notes" class="notes-input" placeholder="Registre uma ideia, uma pergunta ou algo para revisitar depois…" aria-label="Anotações sobre este tema">${escapeHtml(state.notes[notesKey] || '')}</textarea><div class="notes-footer"><span>Suas notas ficam salvas neste dispositivo.</span><span id="notes-status">Salvo automaticamente</span></div></section>`;
}

function libraryItems(query) {
  const normalized = query.trim().toLocaleLowerCase('pt-BR');
  const filtered = topics.map((topic, index) => ({ topic, index })).filter(({ topic }) => {
    const matchesCategory = activeCategory === 'Todas' || topic.category === activeCategory;
    const matchesSearch = !normalized || `${topic.title} ${topic.category} ${topic.summary.join(' ')}`.toLocaleLowerCase('pt-BR').includes(normalized);
    return matchesCategory && matchesSearch;
  });
  if (!filtered.length) return '<div class="empty-state">Nenhum tema encontrado. Tente outra busca.</div>';
  return filtered.map(({ topic, index }) => {
    const key = `topic-${index}`;
    const done = state.completed.includes(key);
    return `<article class="library-item"><div class="library-item-main"><span class="topic-number">0${index + 1}</span><div class="library-copy"><div class="library-category">${escapeHtml(topic.category)}</div><h2>${escapeHtml(topic.title)}</h2><p>${escapeHtml(topic.summary[0])}</p></div></div><div class="library-item-side"><span class="library-status${done ? ' is-done' : ''}">${done ? 'Concluído' : topic.duration}</span><button class="arrow-button" data-open-topic="${index}" aria-label="Abrir ${escapeHtml(topic.title)}">${icon('arrow')}</button></div></article>`;
  }).join('');
}

function progressView() {
  const completedDates = new Set(state.completed.filter((key) => /^\d{4}-\d{2}-\d{2}$/.test(key)));
  const completedTopics = state.completed.filter((key) => key.startsWith('topic-')).map((key) => topics[Number(key.slice(6))]).filter(Boolean);
  const start = new Date();
  start.setDate(start.getDate() - 34);
  const cells = Array.from({ length: 35 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    const key = dateKey(date);
    const isDone = completedDates.has(key);
    return `<div class="activity-cell${isDone ? ' is-done' : ''}${key === today ? ' is-today' : ''}" title="${formatShortDate(key)}${isDone ? ' · concluído' : ''}">${date.getDate()}</div>`;
  }).join('');
  const doneList = completedTopics.length ? completedTopics.map((topic) => `<div class="completed-entry"><span class="check-mark">${icon('check')}</span><div><strong>${escapeHtml(topic.title)}</strong><span>${escapeHtml(topic.category)}</span></div></div>`).join('') : '<div class="completed-empty">Os temas que você concluir na biblioteca aparecem aqui.</div>';
  return `<section class="page-heading"><div><div class="eyebrow">CADA DIA CONTA</div><h1>Seu progresso</h1><p>Uma visão tranquila do caminho que você está construindo, sessão por sessão.</p></div></section>
    <section class="stats-row"><article class="stat-card"><span>Temas concluídos</span><strong>${state.completed.length}</strong></article><article class="stat-card"><span>Sequência atual</span><strong>${currentStreak()} <small class="stat-unit">${currentStreak() === 1 ? 'dia' : 'dias'}</small></strong></article><article class="stat-card"><span>Notas no caderno</span><strong>${Object.values(state.notes).filter((note) => note.trim()).length}</strong></article></section>
    <section class="progress-layout"><div><h2 class="progress-section-title">Seu ritmo recente</h2><div class="activity-panel"><div class="eyebrow">ÚLTIMOS 35 DIAS</div><div class="activity-grid">${cells}</div><div class="activity-labels"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div><div class="activity-legend"><span class="legend-square"></span> Dia com estudo</div></div></div><div><h2 class="progress-section-title">Temas revisitados</h2><div class="completed-panel"><div class="completed-list">${doneList}</div></div></div></section>`;
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}

function render() {
  const container = document.querySelector('#app-main');
  const sectionName = { today: 'HOJE', library: 'BIBLIOTECA', progress: 'PROGRESSO', topic: 'LEITURA' }[activeView];
  document.querySelector('#current-section').textContent = sectionName;
  document.querySelectorAll('[data-view]').forEach((link) => {
    const selected = link.dataset.view === (activeView === 'topic' ? 'library' : activeView);
    link.classList.toggle('is-active', selected);
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#sidebar-streak').textContent = `${currentStreak()} ${currentStreak() === 1 ? 'dia' : 'dias'}`;
  container.innerHTML = activeView === 'today' ? todayView() : activeView === 'library' ? libraryView() : activeView === 'topic' ? libraryTopicView() : progressView();
}

document.querySelector('#today-date').textContent = formatLongDate();
render();
loadDailyTopic();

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
    document.querySelector('#library-results').innerHTML = libraryItems(search.value);
    return;
  }
  if (event.target.closest('[data-action="complete"]')) {
    if (!state.completed.includes(today)) state.completed.push(today);
    saveState();
    render();
    showToast('Estudo concluído. Até a próxima sessão!');
    return;
  }
  const openButton = event.target.closest('[data-open-topic]');
  if (openButton) {
    selectedLibraryTopic = Number(openButton.dataset.openTopic);
    activeView = 'topic';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  if (event.target.closest('[data-action="complete-library"]')) {
    const topicKey = `topic-${selectedLibraryTopic}`;
    if (!state.completed.includes(topicKey)) state.completed.push(topicKey);
    saveState();
    render();
    showToast('Tema registrado no seu progresso.');
  }
});

document.addEventListener('input', (event) => {
  if (event.target.id === 'topic-notes' || event.target.id === 'library-topic-notes') {
    const notesKey = event.target.id === 'topic-notes' ? today : `topic-${selectedLibraryTopic}-notes`;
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
  if (event.target.id === 'library-search') {
    document.querySelector('#library-results').innerHTML = libraryItems(event.target.value);
  }
});