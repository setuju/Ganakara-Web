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
