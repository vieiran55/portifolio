# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio of Antonio Vieira: a single page in Portuguese, built with Vite + React 18 + TypeScript + Tailwind CSS 4, deployed on Vercel (`vercel.json`). No router, no backend, no runtime data fetching.

## Commands

- `npm run dev` — dev server
- `npm run build` — typecheck (`tsc -b`) + production build into `dist/`
- `npm run preview` — serve `dist/` locally
- `npm run lint` — ESLint (flat config in `eslint.config.js`: double quotes, semicolons, 2-space indent, react-hooks rules)
- `npm test` — Vitest in watch mode; `npx vitest run` for a single run, `npx vitest run src/hooks` to filter by path
- `npm run imagens` — regenerate optimized WebP images with sharp (`scripts/otimizar-imagens.mjs`)

## Architecture

- `src/main.tsx` → `src/App.tsx`, which renders `NavBar`, the sections in order inside `<main>`, `Rodape` and the floating `WhatsappButton`.
- Each section is a `<section id>` rendered through `componentes/secao/Secao.tsx` with a `TituloSecao` heading. Navigation is plain `#id` anchors with CSS smooth scrolling (`scroll-margin-top` in `index.css`). The list of sections and their nav labels lives in `src/config/secoes.ts`; `useSecaoAtiva` highlights the visible one. Adding a section means adding it to `App.tsx` and to `SECOES`.
- Content is data-driven from `src/dados/*.json` (experiências, competências, formação, projetos), typed by `src/tipos/conteudo.ts`. Contact links/phone/email are constants in `src/config/contato.ts`.
- Components follow `src/componentes/<kebab-case>/<PascalCase>.tsx`; imports use the `@/` alias for `src/`.

## Styling and visual identity

- Tailwind 4 utilities only (no CSS modules/SCSS). Design tokens are in the `@theme` block of `src/index.css`: `preto`, `verde` (#70FF00, the accent), `branco`, `cinza`, `azul`/`azul-escuro` (gradient bands in Serviços and Experiências), `grafite`; `font-display` is Michroma (self-hosted in `public/fonts/`), `font-sans` is IBM Plex Sans.
- The site's signature is section titles written as a function call (`skills( )`, via `TituloSecao`) and the hero name `< Antonio Vieira />`. The hero typewriter (`useTypewriter`) is the only automatic animation; it and smooth scrolling are disabled under `prefers-reduced-motion`.

## Images and performance

- Never commit raw PNG/JPG screenshots. Run new images through `scripts/otimizar-imagens.mjs` (add an entry to `tarefas`) and commit only the WebP output. Images bundled by import go in `src/assets/` (hashed, cached as immutable by `vercel.json`); images referenced by URL (hero avatar/background, project screenshots in `projetos.json`, `og-image.png`) go in `public/images/`.
- Always give `<img>` explicit `width`/`height`; below-the-fold images use `loading="lazy" decoding="async"`. The hero avatar is preloaded in `index.html` with a `srcset` that must stay in sync with `Perfil.tsx`.
