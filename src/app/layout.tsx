import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'JerseyHeaven - Your Ultimate Football Jersey Destination',
  description: 'Shop authentic football jerseys from major leagues including Premier League, La Liga, Serie A, Bundesliga, and Ligue 1. Premium quality, fast shipping, and unbeatable prices.',
  keywords: 'football jerseys, soccer jerseys, premier league, la liga, serie a, bundesliga, ligue 1, authentic jerseys',
  authors: [{ name: 'JerseyHeaven Team' }],
  openGraph: {
    title: 'JerseyHeaven - Your Ultimate Football Jersey Destination',
    description: 'Shop authentic football jerseys from major leagues. Premium quality, fast shipping, and unbeatable prices.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JerseyHeaven - Your Ultimate Football Jersey Destination',
    description: 'Shop authentic football jerseys from major leagues. Premium quality, fast shipping, and unbeatable prices.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
