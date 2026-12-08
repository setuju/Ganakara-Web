'use client';

import { useEffect, useState } from 'react';
import { getSession } from 'next-auth/react';

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://ganakara-api.onrender.com'
    : 'http://localhost:3001');

const MOCK_USER_ID = '11111111-1111-1111-1111-111111111111';

type Status = 'checking' | 'ok' | 'denied';

export function AdminGuard({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<Status>('checking');

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const session = await getSession();
        const sessionUserId = session?.user?.id;
        const isDev = process.env.NODE_ENV === 'development';

        // In production, require a real NextAuth session (no mock fallback).
        // In development, allow mock fallback for local testing convenience.
        if (!sessionUserId && !isDev) {
          if (!cancelled) {
            setStatus('denied');
            setTimeout(() => {
              window.location.href = '/id';
            }, 1500);
          }
          return;
        }

        const effectiveId = sessionUserId || MOCK_USER_ID;
        const res = await fetch(`${API_URL}/admin/health`, {
          headers: { 'x-user-id': String(effectiveId) },
          cache: 'no-store',
        });

        if (cancelled) return;

        if (res.ok) {
          setStatus('ok');
        } else {
          setStatus('denied');
          setTimeout(() => {
            window.location.href = '/id';
          }, 1500);
        }
      } catch {
        if (cancelled) return;
        setStatus('denied');
        setTimeout(() => {
          window.location.href = '/id';
        }, 1500);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  if (status === 'checking') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-ink-muted text-sm">Checking access...</div>
      </div>
    );
  }

  if (status === 'denied') {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 font-semibold mb-2">Access denied</div>
          <div className="text-ink-muted text-sm">Redirecting...</div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
