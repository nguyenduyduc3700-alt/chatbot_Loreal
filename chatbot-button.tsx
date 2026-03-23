import type { Metadata } from 'next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '600', '700']
})

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-jakarta',
  weight: ['400', '500', '600', '700']
})

export const metadata: Metadata = {
  title: 'L\'Oréal Vietnam - Chăm Sóc Da & Tóc Cao Cấp',
  description: 'Khám phá sản phẩm chăm sóc da và tóc cao cấp từ L\'Oréal. Tư vấn chuyên sâu từ AI, giao hàng nhanh, chính hãng 100%.',
  keywords: 'chăm sóc da, chăm sóc tóc, mỹ phẩm, L\'Oréal, sản phẩm chính hãng',
  authors: [{ name: 'L\'Oréal Vietnam' }],
  creator: 'L\'Oréal Vietnam',
  publisher: 'L\'Oréal',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  generator: 'v0.app',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: 'https://loreal-vietnam.com',
    siteName: 'L\'Oréal Vietnam',
    title: 'L\'Oréal Vietnam - Chăm Sóc Da & Tóc Cao Cấp',
    description: 'Khám phá sản phẩm chăm sóc da và tóc cao cấp từ L\'Oréal',
  },
  metadataBase: new URL('https://loreal-vietnam.com'),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-white">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
