# Ganakara Web (Next.js)

Aplikasi frontend Ganakara: AI Personal Finance berbasis Next.js 14 App Router dengan Morphing UI (Mobile & Desktop).

## ?? Fitur Utama
- **AI Multimodal**: Voice input (Web Speech) & Scan struk (OpenRouter Vision).
- **UI/UX**: Bento Grid, Dark/Light Mode (`next-themes`), Toast (`sonner`), Skeleton Loading.
- **Auth**: NextAuth v4 (Google & GitHub).
- **Mobile**: Capacitor terintegrasi (Android & iOS).

## ??? Tech Stack
- Next.js 14, React 18, TypeScript
- Tailwind CSS + clsx + tailwind-merge
- Recharts (Visualisasi Data)
- Capacitor (Hybrid App)

## ?? Development
```bash
pnpm install
pnpm typecheck
pnpm lint
# Jangan jalankan `pnpm build` di WSL (OOM), biarkan Vercel yang build.
```

---

## Recent Updates — v0.8.0 (Sesi 07, 2026-11-22)

- **Quick Action FAB**: floating button (bottom-left) opens reusable QuickInput modal — voice/OCR/parser accessible from anywhere.
- **Export CSV/PDF**: Journal exports filtered view (CSV or PDF); Ledger exports sorted view with running balance column (PDF).
- **iOS CI**: GitHub Actions workflow (\`build-ios.yml\`) produces unsigned IPA. Signed build documented in \`Docs/docs/IOS_SETUP.md\` (needs Apple Dev Cert).
- **Fix**: \`fetchTransactions()\` now passes \`limit\` to API (accurate running balance for >50 transactions).
- **Fix**: \`.pb-safe\` CSS defined (iOS safe-area bottom padding).

New deps: \`papaparse@5.7.1\`, \`jspdf@2.5.2\`, \`jspdf-autotable@3.8.2\`, \`@types/papaparse\` (dev).
