# Fashion Film Series Site

A lightweight Vite + React site for organizing a fashion film documentary series — featuring a schedule, screening notes, and a mood board.

## Stack

- **Vite** + **React** (SPA)
- **react-router-dom** for client-side routing
- Plain CSS — no framework, easy to restyle
- **Vercel** for hosting (see `vercel.json`)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Weekly screening schedule |
| `/notes` | Post-watch observations by category |
| `/moodboard` | Visual inspiration board |

## Getting started

```bash
npm install
npm run dev
```

## Updating content

All film data lives in `src/data/films.js`. Add a film object, change the `status` from `"upcoming"` to `"watched"`, and fill in `notes` to surface them on the Notes page.

## Deploying to Vercel

Connect the GitHub repo in the Vercel dashboard — it will auto-detect Vite. The `vercel.json` handles SPA client-side routing rewrites.
