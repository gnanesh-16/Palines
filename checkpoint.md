# Palines Checkpoint Log

**Last Updated:** 2026-12-05T14:04+05:30
**Current Phase:** Root Consolidated, Modularized & Running Live

## Workspace Layout (`/Users/gnaneshb/Developer/Palines/`)
- `apps/site/` — `@palines/site` (Next.js 16.5.0, running live at `http://localhost:3002`)
  - `app/page.tsx` -> `components/home/homepage.tsx` -> `components/home/sections/*`
  - `app/app/page.tsx` -> `components/app/*` (6-step onboarding + local chat workspace)
  - `app/create/`, `app/create/preview/`, `app/threads/`
- `apps/chat/` — `@palines/chat` (full AI chat app, `apps/chat/palines/`, `app/palines.css`, `chat.config.ts`)
- `apps/docs/` — `@palines/docs` (Blume/Astro documentation)
- `apps/electron/` — `@palines/electron`
- `apps/videos/` — `@palines/videos`
- `packages/` — `brand`, `cli` (`palines`), `registry`, `registry-validation`, `thread`, `chat-visual-tests`
- `progress.md`, `checkpoint.md` — context tracking files

## Live Server
- Command: `bun run dev:site` (daemon `task-266`)
- Local URL: `http://localhost:3002` (routes: `/`, `/app`, `/create`, `/create/preview`, `/threads`)
