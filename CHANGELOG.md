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
