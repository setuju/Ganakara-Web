'use client';

import { SessionProvider } from 'next-auth/react';
import { AdminGuard } from './AdminGuard';

export function AdminProviders({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AdminGuard>{children}</AdminGuard>
    </SessionProvider>
  );
}
