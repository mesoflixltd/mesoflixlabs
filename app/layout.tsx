import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Geist } from 'next/font/google'
import { ThemeProvider } from '@/components/site/theme-provider'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const title = 'MesoflixLabs — Build. Rank. Promote.'
const description =
  'MesoflixLabs is the all-in-one platform for digital entrepreneurs: build a professional website, rank in search and run ad campaigns from one subscription.'

export const metadata: Metadata = {
  metadataBase: new URL('https://mesoflixlabs.com'),
  title: {
    default: title,
    template: '%s · MesoflixLabs',
  },
  description,
  applicationName: 'MesoflixLabs',
  generator: 'v0.app',
  keywords: [
    'website builder for coaches',
    'SEO platform',
    'ad campaign manager',
    'trading mentor website',
    'digital business platform',
    'MesoflixLabs',
  ],
  openGraph: {
    type: 'website',
    url: 'https://mesoflixlabs.com',
    siteName: 'MesoflixLabs',
    title,
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5eee2' },
    { media: '(prefers-color-scheme: dark)', color: '#15100b' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${bricolage.variable} bg-background`}
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
