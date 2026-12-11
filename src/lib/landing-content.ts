export type LandingLocale = 'id' | 'en';

export const LANDING_CONTENT = {
  id: {
    nav: {
      brand: 'Ganakara',
      features: 'Fitur',
      howItWorks: 'Cara Kerja',
      faq: 'FAQ',
      signIn: 'Masuk',
      start: 'Mulai Gratis',
    },
    hero: {
      badge: 'AI Parser Bahasa Indonesia · Multi-Currency',
      title: 'Keuangan Anda,\nTerkendali dalam 3 Detik.',
      subtitle: 'Catat transaksi lewat teks, suara, atau foto struk. AI memahami Bahasa Indonesia — termasuk slang. Multi-currency, multi-workspace, semua dalam satu aplikasi.',
      ctaPrimary: 'Mulai Gratis',
      ctaSecondary: 'Lihat Fitur',
      trustLine: 'Gratis · Tanpa kartu kredit · Data terenkripsi',
    },
    trust: {
      items: [
        { icon: '🇮🇩', label: 'Dibangun untuk Indonesia' },
        { icon: '🔒', label: 'Data terenkripsi' },
        { icon: '💱', label: '8 mata uang' },
        { icon: '📱', label: 'Install sebagai app' },
      ],
    },
    features: {
      title: 'Semua yang Anda Butuhkan',
      subtitle: 'Satu aplikasi, satu tempat, untuk seluruh keuangan Anda.',
      items: [
        { icon: '✨', title: 'AI Parser Bilingual', desc: 'Ketik natural: "kopi 25rb" atau "bought lunch 50k". AI parse otomatis dengan presisi.' },
        { icon: '💱', title: 'Multi-Currency', desc: '8 mata uang dengan kurs real-time: IDR, USD, EUR, GBP, SGD, JPY, AUD, CAD.' },
        { icon: '🏢', title: 'Multi-Workspace', desc: 'Pribadi, keluarga, bisnis. Satu akun, banyak ruang dengan data terisolasi.' },
        { icon: '🎯', title: 'Budgeting Cerdas', desc: 'Target tabungan, sinking fund, progress bar waktu yang jelas.' },
        { icon: '💳', title: 'Utang & Piutang', desc: 'DP, admin fee, tenor, auto-kalkulasi cicilan, sinkronisasi ke ledger otomatis.' },
        { icon: '📊', title: 'Laporan Visual', desc: 'Chart interaktif, insight edukatif, export PDF untuk presentasi.' },
        { icon: '📲', title: 'PWA Installable', desc: 'Install di HP. Offline-ready. Native feel di Android & iOS.' },
        { icon: '🛡️', title: 'Keamanan Terjamin', desc: 'HMAC-signed requests, HTTPS, tanpa iklan, tanpa tracking pihak ketiga.' },
      ],
    },
    howItWorks: {
      title: 'Cara Kerja',
      subtitle: 'Tiga langkah. Nol kerumitan.',
      steps: [
        { num: '1', title: 'Ketik', desc: 'Contoh: "makan siang 50rb kemarin" atau "coffee $5 today". Bisa juga suara atau foto struk.' },
        { num: '2', title: 'Preview', desc: 'AI parse otomatis: amount, kategori, tanggal. Edit kalau perlu sebelum simpan.' },
        { num: '3', title: 'Selesai', desc: 'Tersimpan di ledger. Balance update real-time. Laporan langsung terupdate.' },
      ],
    },
    faq: {
      title: 'Pertanyaan Umum',
      items: [
        { q: 'Apakah gratis?', a: 'Ya, gratis untuk penggunaan pribadi. Fitur premium (Vault mode, AI lanjutan) akan datang di masa mendatang.' },
        { q: 'Apakah data saya aman?', a: 'Ya. Koneksi HTTPS, request ditandatangani HMAC, tanpa iklan, tanpa track pihak ketiga. Kami tidak menjual data Anda.' },
        { q: 'Bisa untuk keluarga?', a: 'Ya. Buat workspace keluarga dan undang anggota via link. Data terisolasi per workspace.' },
        { q: 'Bisa install di HP?', a: 'Ya. Chrome/Edge Android mendukung install PWA. iOS via Safari → Add to Home Screen. Ukuran ringan (~2MB).' },
        { q: 'Bagaimana dengan mata uang asing?', a: '8 mata uang didukung dengan kurs real-time. Semua disimpan dalam IDR sebagai base, ditampilkan dalam mata uang pilihan Anda.' },
        { q: 'Apakah ada aplikasi native?', a: 'PWA saat ini (install langsung dari browser). Android APK debug via GitHub Actions. iOS dalam pengembangan.' },
      ],
    },
    cta: {
      title: 'Siap Mengubah Cara Anda Mengelola Uang?',
      subtitle: 'Bergabung dengan pengguna yang sudah mengendalikan keuangan mereka.',
      button: 'Mulai Gratis',
      trustLine: 'Masuk dengan Google atau GitHub · Gratis selamanya untuk personal',
    },
    footer: {
      tagline: 'Personal & Family Finance untuk Indonesia.',
      sections: {
        product: {
          title: 'Produk',
          links: [
            { label: 'Fitur', href: '#features' },
            { label: 'Cara Kerja', href: '#how-it-works' },
            { label: 'FAQ', href: '#faq' },
          ],
        },
        legal: {
          title: 'Legal',
          links: [
            { label: 'Syarat Layanan', href: '/id/legal/terms' },
            { label: 'Kebijakan Privasi', href: '/id/legal/privacy' },
            { label: 'Kebijakan Cookie', href: '/id/legal/cookies' },
            { label: 'Perjanjian Pengguna', href: '/id/legal/user-agreement' },
          ],
        },
        about: {
          title: 'Tentang',
          links: [
            { label: 'GitHub', href: 'https://github.com/setuju/Ganakara-Web' },
            { label: 'Status', href: 'https://ganakara-api.onrender.com/health' },
          ],
        },
      },
      copyright: '© 2026 Ganakara. Semua hak dilindungi.',
    },
  },
  en: {
    nav: {
      brand: 'Ganakara',
      features: 'Features',
      howItWorks: 'How It Works',
      faq: 'FAQ',
      signIn: 'Sign In',
      start: 'Start Free',
    },
    hero: {
      badge: 'Indonesian AI Parser · Multi-Currency',
      title: 'Your Finances,\nin Control in 3 Seconds.',
      subtitle: 'Log transactions via text, voice, or receipt photo. AI understands both Indonesian and English — including slang. Multi-currency, multi-workspace, all in one app.',
      ctaPrimary: 'Get Started Free',
      ctaSecondary: 'See Features',
      trustLine: 'Free · No credit card · Encrypted data',
    },
    trust: {
      items: [
        { icon: '🇮🇩', label: 'Built for Indonesia' },
        { icon: '🔒', label: 'Encrypted data' },
        { icon: '💱', label: '8 currencies' },
        { icon: '📱', label: 'Install as app' },
      ],
    },
    features: {
      title: 'Everything You Need',
      subtitle: 'One app, one place, for all your finances.',
      items: [
        { icon: '✨', title: 'Bilingual AI Parser', desc: 'Type naturally: "coffee 25k" or "bought lunch 50k". AI parses with precision.' },
        { icon: '💱', title: 'Multi-Currency', desc: '8 currencies with real-time rates: IDR, USD, EUR, GBP, SGD, JPY, AUD, CAD.' },
        { icon: '🏢', title: 'Multi-Workspace', desc: 'Personal, family, business. One account, many spaces with isolated data.' },
        { icon: '🎯', title: 'Smart Budgeting', desc: 'Savings targets, sinking funds, clear time-progress bars.' },
        { icon: '💳', title: 'Debts & Receivables', desc: 'Down payment, fees, tenor, auto-calculated installments, ledger sync.' },
        { icon: '📊', title: 'Visual Reports', desc: 'Interactive charts, educational insights, PDF export for presentations.' },
        { icon: '📲', title: 'Installable PWA', desc: 'Install on phone. Offline-ready. Native feel on Android & iOS.' },
        { icon: '🛡️', title: 'Rock-Solid Security', desc: 'HMAC-signed requests, HTTPS, no ads, no third-party tracking.' },
      ],
    },
    howItWorks: {
      title: 'How It Works',
      subtitle: 'Three steps. Zero complexity.',
      steps: [
        { num: '1', title: 'Type', desc: 'Example: "lunch 50k yesterday" or "coffee $5 today". Voice or receipt photo also supported.' },
        { num: '2', title: 'Preview', desc: 'AI parses automatically: amount, category, date. Edit if needed before saving.' },
        { num: '3', title: 'Done', desc: 'Saved to ledger. Balance updates in real-time. Reports update instantly.' },
      ],
    },
    faq: {
      title: 'Frequently Asked Questions',
      items: [
        { q: 'Is it free?', a: 'Yes, free for personal use. Premium features (Vault mode, advanced AI) coming in the future.' },
        { q: 'Is my data safe?', a: 'Yes. HTTPS connection, HMAC-signed requests, no ads, no third-party tracking. We do not sell your data.' },
        { q: 'Can I use it for family?', a: 'Yes. Create a family workspace and invite members via link. Data is isolated per workspace.' },
        { q: 'Can I install it on my phone?', a: 'Yes. Chrome/Edge Android support PWA install. iOS via Safari → Add to Home Screen. Lightweight (~2MB).' },
        { q: 'What about foreign currencies?', a: '8 currencies supported with real-time rates. All stored in IDR as base, displayed in your chosen currency.' },
        { q: 'Is there a native app?', a: 'PWA currently (install directly from browser). Android APK debug via GitHub Actions. iOS in development.' },
      ],
    },
    cta: {
      title: 'Ready to Transform How You Manage Money?',
      subtitle: 'Join users who already have their finances under control.',
      button: 'Get Started Free',
      trustLine: 'Sign in with Google or GitHub · Free forever for personal use',
    },
    footer: {
      tagline: 'Personal & Family Finance for Indonesia.',
      sections: {
        product: {
          title: 'Product',
          links: [
            { label: 'Features', href: '#features' },
            { label: 'How It Works', href: '#how-it-works' },
            { label: 'FAQ', href: '#faq' },
          ],
        },
        legal: {
          title: 'Legal',
          links: [
            { label: 'Terms of Service', href: '/en/legal/terms' },
            { label: 'Privacy Policy', href: '/en/legal/privacy' },
            { label: 'Cookie Policy', href: '/en/legal/cookies' },
            { label: 'User Agreement', href: '/en/legal/user-agreement' },
          ],
        },
        about: {
          title: 'About',
          links: [
            { label: 'GitHub', href: 'https://github.com/setuju/Ganakara-Web' },
            { label: 'Status', href: 'https://ganakara-api.onrender.com/health' },
          ],
        },
      },
      copyright: '© 2026 Ganakara. All rights reserved.',
    },
  },
};

export type LandingContent = typeof LANDING_CONTENT.id;
