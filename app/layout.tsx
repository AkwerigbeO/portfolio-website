import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from 'next-themes'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'
import { ScrollProgress } from '@/components/scroll-progress'

export const metadata: Metadata = {
  title: 'Akwerigbe O. Okeoghene | Cloud Engineer | Frontend Developer | AI Integrator',
  description: 'Portfolio of Akwerigbe O. Okeoghene – Cloud Engineer, Frontend Developer, and AI Integrator. Projects, experience, and contact information.',
  openGraph: {
    title: 'Akwerigbe O. Okeoghene | Cloud Engineer | Frontend Developer | AI Integrator',
    description: 'Portfolio of Akwerigbe O. Okeoghene – Cloud Engineer, Frontend Developer, and AI Integrator. Projects, experience, and contact information.',
    url: 'https://example.com',
    siteName: 'Akwerigbe O. Okeoghene Portfolio',
    images: [
      { url: '/og.svg', width: 1200, height: 630, alt: 'Portfolio OG' },
    ],
    locale: 'en_US',
    type: 'website',
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}