# Pronta

Base inicial do novo SaaS com a mesma stack do `comprovou`.

## Stack

- Next.js 16 com App Router
- React 19
- Supabase SSR para autenticacao
- Vitest para testes unitarios
- Playwright para E2E
- Vercel para preview e producao

## Primeiros passos

1. Copie `.env.example` para `.env.local`
2. Preencha as variaveis do Supabase
3. Rode `npm install`
4. Rode `npm run dev`

## Ambientes

- `preview`: projeto Supabase separado, variaveis de preview na Vercel e banco isolado
- `production`: projeto Supabase separado, variaveis de producao na Vercel e banco isolado

Mais detalhes em [docs/architecture.md](./docs/architecture.md).
