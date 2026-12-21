# Winola AI

Warm editorial creative studio UI for producing ad concepts and reviewing Meta (Instagram & Facebook) campaign performance. Built with React, TypeScript, Vite, Lucide React, and locally bundled Newsreader and DM Sans fonts.

## GitHub Pages

- **Live Base URL:** `https://kris-zar.github.io/Winola-AI/`
- **Workflow:** [deploy-pages.yml](.github/workflows/deploy-pages.yml) builds `frontend/` with `npm run build:pages` (`base=/Winola-AI/`) and deploys `frontend/dist` to GitHub Pages on every push to `main`.
- Enable GitHub Pages in repository **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Local Development & Build

```bash
cd frontend
npm install
npm run dev
```

Production build and lint checks:

```bash
cd frontend
npm run build
npm run build:pages
npm run lint
npm run preview
```

## Direct Preview URLs

All six views are directly loadable by pathname (`/` renders the Dashboard):

- **Dashboard:** `/dashboard`
- **Create — Video Ad:** `/create`
- **Create — Banner / Image:** `/create/banner`
- **Insights:** `/insights`
- **Library:** `/library`
- **Settings:** `/settings`

## Photography & Brand Assets

All photography under `frontend/src/assets/images/` consists of original unbranded studio stills generated for this project, paired with the supplied `Winola_AI_Logo.png` wordmark.
