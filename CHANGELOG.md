# Changelog — Ganakara-Web

## [v0.6.0] — 2026-11-15 (Session 06)
### Added
- **Morphing UI & AppShell**: Responsive layout (Sidebar for Desktop, Bottom Nav for Mobile).
- **Dark Mode**: Full dark theme support via next-themes and Tailwind `class` strategy.
- **Pages**: Added `/journal` (with edit/delete modal), `/ledger` (running balance), `/reports` (Recharts), and `/settings`.
- **NextAuth v4**: Google & GitHub login, custom `/login` page, dynamic avatars.
- **AI Assistant**: Floating Chat Widget connected to `/assistant/chat`.
- **Capacitor Setup**: Mobile bridge for Android & iOS (Remote URL mode).
- **CI/CD**: GitHub Actions workflow to build Android `.apk`.

### Fixed
- Resolved ESLint strict types (readonly arrays, `any` removal) blocking Vercel builds.
- Fixed `x-user-id` propagation to use `next-auth` session.
