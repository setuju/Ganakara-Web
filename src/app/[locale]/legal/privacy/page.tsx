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
            {isId ? 'Kebijakan Privasi' : 'Privacy Policy'}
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
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. Data yang Dikumpulkan</h2>
              <p>Kami mengumpulkan informasi akun (email, nama) dan data transaksi yang Anda masukkan. Kami tidak menjual data Anda ke pihak ketiga.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Keamanan Data</h2>
              <p>Semua transmisi data dilindungi menggunakan HTTPS. Request API ditandatangani menggunakan HMAC untuk mencegah manipulasi data.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Enkripsi Zero-Knowledge</h2>
              <p>Kami sedang mengembangkan fitur Vault opsional dengan enkripsi zero-knowledge. Jika diaktifkan, kunci enkripsi hanya tersimpan di perangkat Anda.</p>
            </>
          ) : (
            <>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. Data We Collect</h2>
              <p>We collect account information (email, name) and transaction data you enter. We do not sell your data to third parties.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Data Security</h2>
              <p>All data transmission is protected via HTTPS. API requests are signed using HMAC to prevent tampering.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Zero-Knowledge Encryption</h2>
              <p>We are developing an optional Vault feature with zero-knowledge encryption. When enabled, encryption keys are only stored on your device.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
