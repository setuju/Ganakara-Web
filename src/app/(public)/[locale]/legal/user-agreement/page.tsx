
export default async function LegalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isId = locale === 'id';

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 pb-6 border-b border-card-border">
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            {isId ? 'Perjanjian Pengguna' : 'User Agreement'}
          </h1>
          <p className="text-sm text-ink-muted">
            {isId ? 'Terakhir diperbarui: 12 Desember 2026' : 'Last updated: December 12, 2026'}
          </p>
          
        </div>

        <div className="prose prose-sm md:prose-base dark:prose-invert max-w-none text-ink-muted leading-relaxed">
          {isId ? (
            <>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. Akun Pengguna</h2>
              <p>Anda harus berusia minimal 17 tahun atau memiliki izin orang tua untuk menggunakan layanan ini. Satu akun hanya untuk satu pengguna.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Workspace Keluarga</h2>
              <p>Saat menggunakan Workspace Keluarga, data transaksi dibagikan ke seluruh anggota workspace. Pastikan Anda hanya mengundang orang yang dipercaya.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Penghentian Layanan</h2>
              <p>Kami berhak menangguhkan akun yang melanggar ketentuan tanpa pemberitahuan sebelumnya.</p>
            </>
          ) : (
            <>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>1. User Account</h2>
              <p>You must be at least 17 years old or have parental consent to use this service. One account per user.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>2. Family Workspace</h2>
              <p>When using a Family Workspace, transaction data is shared with all workspace members. Only invite people you trust.</p>
              <h2 className='text-xl font-semibold text-foreground mt-8 mb-4'>3. Service Termination</h2>
              <p>We reserve the right to suspend accounts that violate these terms without prior notice.</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
