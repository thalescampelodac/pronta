import type { Metadata } from 'next'
import { Fraunces, Inter } from 'next/font/google'
import { AuthSessionSync } from '@/components/auth/auth-session-sync'
import './globals.css'

const bodyFont = Inter({
  subsets: ['latin'],
  display: 'swap',
})

const headingFont = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
})

export const metadata: Metadata = {
  title: 'Pronta',
  description: 'Landing, autenticacao e base operacional para um SaaS com billing.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${bodyFont.className} ${headingFont.variable}`}>
      <body className="antialiased">
        <AuthSessionSync />
        {children}
      </body>
    </html>
  )
}
