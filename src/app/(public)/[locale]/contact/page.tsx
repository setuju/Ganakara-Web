import Link from 'next/link';
import { ArrowLeft, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const isId = locale === 'id';

  return (
    <div className="">
      <div className="mx-auto max-w-3xl">
        <Link href={`/${locale}`} className="inline-flex items-center text-sm text-brand hover:underline mb-8">
          <ArrowLeft className="h-4 w-4 mr-2" />
          {isId ? 'Kembali ke Dashboard' : 'Back to Dashboard'}
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4">
            {isId ? 'Hubungi Kami' : 'Contact Us'}
          </h1>
          <p className="text-lg text-ink-muted">
            {isId 
              ? 'Punya pertanyaan, masukan, atau kendala? Tim kami siap membantu.'
              : 'Have a question, feedback, or issue? Our team is here to help.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-card-border bg-card p-8 text-center shadow-sm">
            <div className="mx-auto w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center mb-4">
              <Mail className="h-6 w-6 text-brand" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Email</h2>
            <p className="text-sm text-ink-muted mb-4">
              {isId ? 'Kunjungi halaman kontak kami untuk bantuan teknis atau pertanyaan umum.' : 'Visit our contact page for technical support or general inquiries.'}
            </p>
            <a 
              href={`https://saturumah.net/${locale}/contact/`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-brand font-medium hover:underline"
            >
              saturumah.net/{locale}/contact/
            </a>
          </div>

          <div className="rounded-2xl border border-card-border bg-card p-8 text-center shadow-sm">
            <div className="mx-auto w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="h-6 w-6 text-brand" />
            </div>
            <h2 className="text-xl font-semibold mb-2">
              {isId ? 'Asisten AI' : 'AI Assistant'}
            </h2>
            <p className="text-sm text-ink-muted mb-4">
              {isId ? 'Tanyakan langsung ke Asisten AI kami di dalam aplikasi untuk bantuan cepat.' : 'Ask our AI Assistant directly inside the app for quick help.'}
            </p>
            <Link href={`/${locale}`}>
              <Button variant="secondary" className="w-full">
                {isId ? 'Buka Aplikasi' : 'Open App'}
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-12 text-center text-sm text-ink-muted">
          <p>{isId ? 'Kantor pusat:' : 'Headquarters:'} Medan, Indonesia</p>
          <p className="mt-1">{isId ? 'Waktu operasional: Senin - Jumat, 09:00 - 17:00 WIB' : 'Operating hours: Monday - Friday, 09:00 - 17:00 WIB'}</p>
        </div>
      </div>
    </div>
  );
}
