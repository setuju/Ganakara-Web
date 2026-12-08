import '../globals.css';
import type { Metadata, Viewport } from 'next';
import { SessionProvider } from 'next-auth/react';
import { AdminGuard } from './AdminGuard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Admin — Ganakara',
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#1a1a2e',
  width: 'device-width',
  initialScale: 1,
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-sans">
        <SessionProvider>
          <AdminGuard>
            <div className="min-h-screen flex">
              <aside className="w-56 border-r border-card-border bg-card p-4 flex flex-col">
                <Link href="/admin" className="font-bold text-lg mb-6 text-brand">
                  🛡️ Ganakara Admin
                </Link>
                <nav className="flex flex-col gap-1">
                  <Link
                    href="/admin"
                    className="px-3 py-2 rounded hover:bg-surface text-sm text-ink"
                  >
                    Dashboard
                  </Link>
                  <Link
                    href="/admin/users"
                    className="px-3 py-2 rounded hover:bg-surface text-sm text-ink"
                  >
                    Users
                  </Link>
                  <Link
                    href="/admin/audit"
                    className="px-3 py-2 rounded hover:bg-surface text-sm text-ink"
                  >
                    Audit Log
                  </Link>
                </nav>
                <div className="mt-auto pt-4 border-t border-card-border text-xs text-ink-muted">
                  <Link href="/id" className="hover:text-ink">
                    ← Back to app
                  </Link>
                </div>
              </aside>
              <main className="flex-1 p-8 overflow-auto">{children}</main>
            </div>
          </AdminGuard>
        </SessionProvider>
      </body>
    </html>
  );
}
