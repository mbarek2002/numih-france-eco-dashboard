import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Numih France - Patient Dashboard',
  description: 'Eco-designed patient dashboard with digital sobriety',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className="eco-mode">
      <body className="eco-mode min-h-screen">
        {children}
      </body>
    </html>
  )
}

