## [0.9.0] - 2026-12-05
### Added
- **Budgeting & Debt**: Full UI for financial planning, sinking funds, and liabilities with auto-calculations.
- **Multi-Tenant**: Workspace switcher in header, create workspace in settings, full data isolation.
- **Reports**: Single column layout, human-readable tooltips, infographic descriptions, and PDF print export.
- **Currency Page**: Vice-versa calculator, accurate fallback rates.
### Fixed
- Fastify "Bad Request" on empty body (DELETE/PUT).
- Recharts hydration errors and TypeScript `any` issues.

## [0.8.0] - 2026-11-22
### Added
- Quick Action FAB: single FAB (bottom-left) opens modal with reusable QuickInput (voice/OCR/parser/category picker). Dispatches `ganakara:tx-created` event; Dashboard/Journal/Ledger/Reports auto-reload.
- CSV/PDF export in Journal (filtered view) and Ledger (sorted view, with running balance column). Client-side via papaparse + jspdf + jspdf-autotable.
- iOS CI: `.github/workflows/build-ios.yml` builds unsigned IPA on macOS-14 runner. Signed path documented in `Docs/docs/IOS_SETUP.md`.

### Changed
- jspdf pinned to 2.5.2, jspdf-autotable pinned to 3.8.2 (runtime compat — 4.x has different CJS export shape)

### Fixed
- `fetchTransactions()` now passes `limit` query param to API (was always returning 50 rows, causing running balance inaccuracies on Ledger for users with >50 transactions)
- `.pb-safe` CSS utility added (referenced in AppShell:82 but undefined — iOS safe-area bottom padding)

---

# Changelog — Ganakara-Web

## [v0.7.0] — 2026-11-15 (Session 06)
### Added
- **UI/UX**: Bento Grid Dashboard, Dark Mode toggle, Skeleton Loading, Empty States, Sonner Toast.
- **Voice UX**: Custom modal, live transcript, 1.5s silence timeout, 30s max duration.
- **Camera OCR**: Client-side image compression, auto-parse transaction after OCR.
- **Ledger**: Advanced time filters, column sorting (asc/desc), dynamic summaries.
- **Reports**: Income/Expense toggle, fixed pie chart colors, custom dark-mode tooltips.
- **Mobile**: PWA manifest, Capacitor Android setup, GitHub Actions CI for APK.
### Fixed
- Fixed fatal running balance bug in Ledger (fetched all transactions instead of 50).
- Replaced all blocking `alert()` with non-blocking `toast`.
- Fixed strict ESLint issues (Recharts tooltips, unused imports).

## [v0.6.0] — 2026-11-15 (Session 05)
- CategoryPicker integration, NextAuth setup, Assistant Widget.
