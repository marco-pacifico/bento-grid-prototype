# AGENTS.md

## Cursor Cloud specific instructions

This is a Next.js front-end prototype app ("Bento Grid Prototype") with **no backend, database, or external service dependencies**.

### Services

| Service | Command | Port |
|---|---|---|
| Dev server | `npm run dev` | 3000 |

### Key commands

- **Install deps:** `npm install`
- **Lint:** `npm run lint`
- **Build:** `npm run build`
- **Dev server:** `npm run dev` (serves all routes: `/`, `/v1`, `/v2`, `/v3`, `/v4`)

### Notes

- The project uses `package-lock.json` (npm). Do not use yarn/pnpm/bun.
- All dependencies use `"latest"` in `package.json`; pinned versions are in `package-lock.json`.
- No automated test suite exists (`npm test` is not configured). Lint (`npm run lint`) and build (`npm run build`) are the primary CI-style checks.
- Next.js font optimization fetches Google Fonts at build/dev time; ensure network access if font loading fails.
