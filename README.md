# Central Music — Web

Front-end (Vue 3 + Vite) do painel administrativo da escola de música.

## Stack

- Vue 3 (Composition API, `<script setup>`)
- Vite
- Vue Router
- Pinia (estado de autenticação)
- Axios

## Pré-requisitos

- Node.js 18+ (o mesmo Node serve; não precisa reinstalar nada além do que você já usa)
- A API (`centralmusic-api`) rodando em `http://localhost:8080`

## Como rodar

```
npm install
npm run dev
```

Abre em `http://localhost:5173`.

A URL da API fica configurada em `.env`:

```
VITE_API_BASE_URL=http://localhost:8080/api
```

## Login

Use as mesmas credenciais do backend (criadas automaticamente no primeiro start da API):

```
usuário: admin
senha: admin123
```

## Estrutura

```
src/
├── api/           # chamadas HTTP (axios)
├── assets/        # tokens de design (cores, tipografia) e estilos base
├── router/        # rotas e guard de autenticação
├── stores/        # estado global (Pinia) — por enquanto só auth
└── views/         # páginas
```

## Identidade visual

- Cor primária: `--color-plum-700` (#2E2247) — veludo de palco
- Acento: `--color-gold-500` (#C9A227) — latão de instrumento
- Fonte de destaque: Fraunces (itálico, para o wordmark e títulos)
- Fonte de interface: Inter
- Fonte para dados/números: IBM Plex Mono

Todos os tokens estão em `src/assets/tokens.css`.
