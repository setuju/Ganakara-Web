import Link from "next/link";

type MaintenancePageProps = {
  params: Promise<{ locale: string }>;
};

const COPY = {
  id: {
    badge: "Pemeliharaan Sistem",
    title: "Layanan API Sedang Dalam Pemeliharaan",
    body: "Koneksi ke backend Ganakara API sedang dijeda sementara akibat batas trafik/pemeliharaan infrastruktur. Data transaksi Anda aman dan tidak hilang.",
    hint: "Status DB (Aiven PostgreSQL & lokal) tetap terjaga; fitur tulis/sinkronisasi akan aktif kembali setelah kuota/layanan pulih.",
    cta: "Coba Muat Ulang",
    home: "Kembali ke Beranda",
  },
  en: {
    badge: "System Maintenance",
    title: "API Service Is Under Maintenance",
    body: "Connections to the Ganakara API backend are temporarily paused due to infrastructure maintenance/bandwidth limits. Your transaction data remains safe.",
    hint: "Database state is preserved; write and sync features will resume once service is restored.",
    cta: "Retry Now",
    home: "Back to Home",
  },
} as const;

export default async function MaintenancePage({ params }: MaintenancePageProps) {
  const { locale } = await params;
  const t = locale === "en" ? COPY.en : COPY.id;
  const prefix = locale === "en" ? "/en" : "/id";

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-6 py-16">
      <section className="w-full max-w-xl rounded-2xl border border-slate-800 bg-slate-900/80 p-8 shadow-xl space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          {t.badge}
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            {t.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            {t.body}
          </p>
          <p className="text-xs sm:text-sm text-slate-400">
            {t.hint}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href={`${prefix}/maintenance`}
            className="inline-flex items-center justify-center rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-medium text-slate-950 hover:bg-emerald-400 transition"
          >
            {t.cta}
          </Link>
          <Link
            href={prefix}
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition"
          >
            {t.home}
          </Link>
        </div>
      </section>
    </main>
  );
}
