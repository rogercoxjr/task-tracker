import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Cox House Cup',
  description: 'Gamified family chore tracking system',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
