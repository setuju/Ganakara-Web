# Changelog — Ganakara-Web

## [Unreleased / 2026-12-16] — `10ffe80`

### Changed
- Applied ESLint flat-config (`eslint.config.mjs`) and TypeScript typecheck cleanups across pages, providers, and dashboard/report components.
- Verified Next.js 15 production build (`next build`, 44/44 static pages generated) and HTTP smoke check (`/`, status `200`).
- Added `.ganakara-backups/` to `.gitignore` to keep local backup artifacts untracked.

### Verified
- `eslint src`: 0 errors, 2 non-blocking `@next/next/no-img-element` warnings (`src/app/[locale]/settings/page.tsx`, `src/components/layout/AppShell.tsx`).
- `tsc --noEmit`: 0 errors.
- `next build` & `smoke-gate.sh all`: `[PASS :: WEB SMOKE GATE]`.
