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
            {isId ? 'Syarat Layanan' : 'Terms of Service'}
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
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. Penerimaan Ketentuan</h2>
              <p>Dengan mengakses dan menggunakan Ganakara, Anda menyetujui untuk terikat oleh Syarat Layanan ini. Jika Anda tidak setuju, harap berhenti menggunakan layanan.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Penggunaan Layanan</h2>
              <p>Ganakara disediakan untuk pencatatan keuangan pribadi dan keluarga. Anda bertanggung jawab atas kerahasiaan akun dan semua aktivitas yang terjadi di bawah akun Anda.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Batasan Tanggung Jawab</h2>
              <p>Ganakara tidak memberikan nasihat keuangan profesional. Kami tidak bertanggung jawab atas keputusan keuangan yang Anda buat berdasarkan data dalam aplikasi.</p>
            </>
          ) : (
            <>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. Acceptance of Terms</h2>
              <p>By accessing and using Ganakara, you agree to be bound by these Terms of Service. If you disagree, please discontinue use.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Use of Service</h2>
              <p>Ganakara is provided for personal and family financial record-keeping. You are responsible for maintaining the confidentiality of your account.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Limitation of Liability</h2>
              <p>Ganakara does not provide professional financial advice. We are not liable for financial decisions made based on data within the app.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
