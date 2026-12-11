'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { joinWorkspace } from '@/lib/api';
import { Users, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

function JoinContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { status } = useSession();
  const token = searchParams.get('token');

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If not logged in, we might want to redirect to login with callback
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push(`/login?callbackUrl=/join?token=${token}`);
    }
  }, [status, router, token]);

  const handleJoin = async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    try {
      await joinWorkspace(token);
      setSuccess(true);
      setTimeout(() => router.push('/'), 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal bergabung');
    } finally {
      setLoading(false);
    }
  };

  if (status === 'loading') return <div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-brand" /></div>;

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4 text-center">
        <AlertCircle className="h-12 w-12 text-semantic-expense" />
        <h1 className="text-xl font-bold">Token Tidak Valid</h1>
        <p className="text-sm text-ink-muted">Link undangan tidak menyertakan token yang benar.</p>
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] space-y-4 text-center">
        <CheckCircle2 className="h-16 w-16 text-semantic-income" />
        <h1 className="text-2xl font-bold">Berhasil Bergabung!</h1>
        <p className="text-sm text-ink-muted">Anda sekarang bisa mengakses workspace ini. Mengalihkan...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-[50vh] space-y-6 text-center max-w-md mx-auto">
      <div className="rounded-full bg-brand/10 p-6">
        <Users className="h-12 w-12 text-brand" />
      </div>
      <div>
        <h1 className="text-2xl font-bold mb-2">Undangan Workspace</h1>
        <p className="text-sm text-ink-muted mb-6">
          Anda diundang untuk bergabung ke sebuah workspace Ganakara. Klik tombol di bawah untuk menerima.
        </p>
        {error && <div className="p-3 mb-4 rounded bg-semantic-expense/10 text-semantic-expense text-sm">{error}</div>}
        <button
          onClick={handleJoin}
          disabled={loading}
          className="px-6 py-3 rounded-lg bg-brand text-white font-medium hover:bg-brand/90 transition disabled:opacity-50 flex items-center gap-2 mx-auto"
        >
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? 'Memproses...' : 'Terima Undangan'}
        </button>
      </div>
    </div>
  );
}

export default function JoinPage() {
  return (
    <Suspense fallback={<div className="flex h-[50vh] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-brand" /></div>}>
      <JoinContent />
    </Suspense>
  );
}
