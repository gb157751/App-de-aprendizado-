# Ritmo

Aplicação web de estudos diários com servidor Node.js/Express, geração de assuntos inéditos em diversas áreas do conhecimento via **Google Gemini** (ou **Groq** opcional), timer **Pomodoro**, transcrição de voz ao vivo e avaliação pela **Técnica Feynman**.

## Funcionalidades

- **Tema do dia e sugestões sob demanda**: gere assuntos inéditos em 12 áreas do conhecimento (Engenharia de Software, IA, Filosofia, Matemática, Língua Portuguesa, História, Biografias, Ciências Naturais, Psicologia, Economia, Arte/Literatura e Geopolítica), escolha o modo aleatório ou digite qualquer tema livre.
- **Método de estudo Pomodoro**: ciclos configuráveis de **15, 25 ou 50 minutos** com pausa automática, alerta sonoro suave e roteiro em 3 passos (*Leitura ativa → Prática rápida → Técnica Feynman*).
- **Explicação por voz + feedback da IA**: clique em **Falar explicação** para transcrever sua fala em tempo real (`pt-BR`, via Web Speech API no Chrome/Edge) e use **Avaliar com IA** para receber retorno sobre acertos, lacunas e uma pergunta de fixação.
- **Biblioteca e progresso**: todos os assuntos gerados ficam salvos na **Biblioteca** com busca, filtros por categoria, anotações automáticas e mapa de constância dos últimos 35 dias.
- **Persistência sem bloqueios**: salva temas e progresso localmente na pasta `data/` por padrão, com suporte opcional ao **Supabase**.

## Executar localmente

1. Instale as dependências e crie o arquivo de ambiente:

```bash
cp .env.example .env
npm install

```

2. Preencha sua chave de IA no `.env` (veja abaixo) e inicie o servidor:

```bash
npm run dev

```

3. Abra [http://localhost:3000](http://localhost:3000). Para conferir o status da IA e do armazenamento, acesse [http://localhost:3000/api/status](http://localhost:3000/api/status).

## Conectar a API Key

### Opção 1: Google Gemini (recomendado)

1. Acesse o [Google AI Studio](https://aistudio.google.com/apikey) e clique em **Create API key**.
2. Cole a chave no arquivo `.env`:

```env
PORT=3000
AI_PROVIDER=gemini
GEMINI_MODEL=gemini-2.5-flash
GEMINI_API_KEY=sua_chave_aqui

```

### Opção 2: Groq (opcional)

1. Gere uma chave no [console Groq](https://console.groq.com/).
2. Configure no `.env`:

```env
PORT=3000
AI_PROVIDER=groq
GROQ_MODEL=llama-3.3-70b-versatile
GROQ_API_KEY=sua_chave_aqui

```

## Conectar Supabase (opcional)

Sem o Supabase, o app funciona normalmente salvando em `data/topics.json` e `data/progress.json`. Caso queira usar banco na nuvem:

1. Crie um projeto no [Supabase](https://supabase.com/dashboard).
2. No **SQL Editor**, execute o conteúdo de `supabase/schema.sql`.
3. Adicione no `.env` a `SUPABASE_URL` e a chave `SUPABASE_SECRET_KEY` (nunca exponha essa chave no frontend).
4. Reinicie `npm run dev`.

## Rotas da API

* `GET /api/status` — verifica provedor de IA ativo, modelo e modo de armazenamento.
* `GET /api/areas` — lista as áreas do conhecimento disponíveis.
* `GET /api/daily-topic?date=YYYY-MM-DD` — retorna ou gera o tema do dia.
* `POST /api/topics/suggest` — gera um assunto inédito (por área ou tema livre) e salva na biblioteca.
* `POST /api/topics/feedback` — avalia a explicação do estudante usando a Técnica Feynman.
* `GET /api/topics` — lista os assuntos salvos na biblioteca.
* `GET /api/progress` e `POST /api/progress` — lê e salva progresso e anotações.
