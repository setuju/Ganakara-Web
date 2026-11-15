import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers/Providers'
import { Toaster } from 'sonner'
import { AppShell } from '@/components/layout/AppShell'

export const metadata: Metadata = {
  title: 'Ganakara | AI Personal Finance',
  description: 'Catat keuangan lebih cepat dengan bantuan AI.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="bg-background text-foreground antialiased font-sans transition-colors duration-200">
        <Providers>
          <AppShell>{children}
          <Toaster richColors position="top-center" /></AppShell>
        </Providers>
      </body>
    </html>
  )
}
