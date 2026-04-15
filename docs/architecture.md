# Arquitetura Inicial

## Objetivo

Esta base ja prepara:

- landing page publica
- autenticacao com email e Google via Supabase
- area autenticada inicial
- testes unitarios e E2E
- CI com gates antes de deploy
- deploy preview e producao via Vercel CLI

## Separacao de ambientes

Use dois projetos Supabase distintos:

- preview: usado por PRs e homologacao
- production: usado apenas pela `main`

Recomendacao:

- manter schemas equivalentes nos dois ambientes
- usar chaves e URLs separadas por ambiente na Vercel
- ativar branch protection na `main` exigindo aprovacao e status checks do workflow `CI`

## Billing

O app ja deixa a navegacao e posicionamento de produto prontos para um SaaS com billing, mas a integracao do provedor ainda fica desacoplada para a proxima etapa.

## Fluxo de deploy

- Pull request: roda lint, unit, build, E2E e faz deploy preview
- Merge em `main`: roda os gates novamente e faz deploy de producao
- `vercel.json` desativa deploy automatico por push direto no Git para centralizar a esteira nos workflows
