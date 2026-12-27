import { Analytics } from '@vercel/analytics/next'
import { Bricolage_Grotesque, Figtree } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'

const bricolage = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', weight: ['400', '500', '600', '700', '800'] })
const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree', weight: ['400', '500', '600', '700', '800'] })

export const metadata: Metadata = {
  title: 'MEI 2027 em 80 Fichas Ilustradas',
  description: 'Entenda as mudanças de 2027 e organize a rotina do MEI com 80 fichas ilustradas, explicações simples e exemplos práticos.',
  generator: 'v0.app',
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
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#226238',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className="bg-background">
      <body className={`${bricolage.variable} ${figtree.variable} font-sans antialiased`}>
        {children}
        <Script id="utmify-pixel-id" strategy="afterInteractive">
          {`window.pixelId = "6b31569cf637968c2a125ce2";`}
        </Script>
        <Script id="utmify-pixel" src="https://cdn.utmify.com.br/scripts/pixel/pixel.js" strategy="afterInteractive" />
        <Script
          id="utmify-utms"
          src="https://cdn.utmify.com.br/scripts/utms/latest.js"
          strategy="afterInteractive"
          data-utmify-prevent-xcod-sck=""
          data-utmify-prevent-subids=""
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
