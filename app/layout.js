import { DM_Sans, DM_Mono } from 'next/font/google'
import localFont from 'next/font/local'
import './globals.css'
import { auth } from '@/auth'
import GlobalSearch from './components/utils/GlobalSearch'

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
})

const dmMono = DM_Mono({
  variable: '--font-dm-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
})

// Self-hosted: next/font/google fails to fetch Fraunces on Vercel builds
const fraunces = localFont({
  variable: '--font-fraunces',
  display: 'swap',
  src: [
    { path: './fonts/fraunces-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/fraunces-latin-500-italic.woff2', weight: '500', style: 'italic' },
    { path: './fonts/fraunces-latin-600-normal.woff2', weight: '600', style: 'normal' },
    { path: './fonts/fraunces-latin-600-italic.woff2', weight: '600', style: 'italic' },
  ],
})

export const metadata = {
  title: 'Latz Portal',
  description: 'Latz Web Design internal portal',
  manifest: '/manifest.json',
  robots: 'noindex, nofollow',
}

export default async function RootLayout({ children }) {
  const session = await auth()
  const isInternal = session?.user?.role === 'internal'

  return (
    <html
      lang='en'
      className={`${dmSans.variable} ${dmMono.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className='min-h-full flex flex-col bg-dark'>
        {children}
        {/* {isInternal && <GlobalSearch />} */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js')`,
          }}
        />
      </body>
    </html>
  )
}