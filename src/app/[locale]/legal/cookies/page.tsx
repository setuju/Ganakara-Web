import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function LegalPage({ params: { locale } }: { params: { locale: string } }) {
  const isId = locale === 'id';

  return (
    <div className="min-h-screen bg-background text-foreground py-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <Link href={`/${locale}`} className="inline-flex items-center text-sm text-brand hover:underline mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {isId ? 'Kembali ke Dashboard' : 'Back to Dashboard'}
        </Link>

        <div className="mb-10 pb-6 border-b border-card-border">
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            {isId ? 'Kebijakan Cookie' : 'Cookie Policy'}
          </h1>
          <p className="text-sm text-ink-muted">
            {isId ? 'Terakhir diperbarui: 12 Desember 2026' : 'Last updated: December 12, 2026'}
          </p>
          <div className="mt-4 inline-block bg-yellow-500/10 border border-yellow-500/20 text-yellow-600 dark:text-yellow-400 text-xs px-3 py-1 rounded-full">
            {isId ? 'Draf — menunggu tinjauan hukum' : 'Draft — pending legal review'}
          </div>
        </div>

        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-ink-muted leading-relaxed">
          {isId ? (
            <>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. Apa itu Cookie?</h2>
              <p>Cookie adalah file teks kecil yang disimpan di browser Anda untuk mengingat preferensi (seperti tema dan bahasa).</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Cookie yang Kami Gunakan</h2>
              <p>Kami hanya menggunakan cookie esensial (sesi login) dan preferensi lokal (tema, bahasa, mata uang). Kami tidak menggunakan cookie pelacakan pihak ketiga.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Mengelola Cookie</h2>
              <p>Anda dapat menghapus cookie melalui pengaturan browser Anda kapan saja.</p>
            </>
          ) : (
            <>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. What are Cookies?</h2>
              <p>Cookies are small text files stored in your browser to remember preferences (like theme and language).</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Cookies We Use</h2>
              <p>We only use essential cookies (login session) and local preferences (theme, language, currency). We do not use third-party tracking cookies.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Managing Cookies</h2>
              <p>You can clear cookies via your browser settings at any time.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
