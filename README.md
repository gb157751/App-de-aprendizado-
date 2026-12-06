# Ritmo

MVP web de estudos diários com servidor Node.js, geração de conteúdo Groq e persistência Supabase.

## Executar localmente

O Node.js LTS foi instalado para este usuário em `~/.local`. Em um novo terminal, confirme a instalação:

```bash
node --version
npm --version
```

Na pasta do projeto:

```bash
npm install
npm run dev
```

Preencha as variáveis no `.env` antes de iniciar os serviços externos. Abra <http://localhost:3000>. O servidor também oferece `/api/status` para conferir a configuração sem revelar valores secretos.

## Conectar Groq

1. Crie uma conta no [console Groq](https://console.groq.com/) e gere uma chave em **API Keys**.
2. Abra o `.env` no VS Code e coloque a chave nova em `GROQ_API_KEY`.
3. O modelo padrão é `openai/gpt-oss-20b`; você pode alterá-lo em `GROQ_MODEL` se outro estiver habilitado na sua conta.

## Conectar Supabase

1. Crie um projeto em [Supabase](https://supabase.com/dashboard).
2. No SQL Editor do projeto, execute o conteúdo de `supabase/schema.sql`.
3. Nas configurações de API do projeto, copie a Project URL para `SUPABASE_URL`.
4. Copie a chave `secret` do Supabase para `SUPABASE_SECRET_KEY`.

A chave `secret` é privilegiada e deve ser usada somente no servidor. Nunca a coloque no frontend, envie por chat ou commite. O `.env` já está ignorado pelo Git.

Quando as três variáveis (`GROQ_API_KEY`, `SUPABASE_URL` e `SUPABASE_SECRET_KEY`) estiverem preenchidas, reinicie `npm run dev`. Em `/api/status`, `dailyTopicReady` deve aparecer como `true`. A rota `/api/daily-topic` reutiliza o tema salvo para o dia e só chama Groq se ainda não houver tema para a data.

## Estado desta etapa

O app web já consulta o backend e mantém temas locais como fallback. O esquema também cria `user_progress` com RLS, mas login e sincronização das anotações/progresso com usuários ainda não estão conectados. O aplicativo Android/iOS com Expo também é uma etapa separada; por enquanto a aplicação acessível é web.
