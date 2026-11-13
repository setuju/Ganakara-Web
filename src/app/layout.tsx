import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Ganakara | AI Personal Finance',
  description: 'Catat keuangan lebih cepat dengan bantuan AI.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-surface text-ink antialiased font-sans">{children}</body>
    </html>
  )
}
