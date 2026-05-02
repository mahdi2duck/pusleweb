import './globals.css'
import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import Navbar from '@/app/(components)/navbar'
import Footer from '@/app/(components)/footer'
import CategoryNav from '@/app/(components)/category-nav'

export const metadata: Metadata = {
  title: 'pusleWEB',
  description: 'Web Tech News Blog',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <html lang="en">
        <body className="antialiased">
          <Navbar />
          <main className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <CategoryNav />
            <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">{children}</div>
          </main>
          <Footer />
        </body>
      </html>
    </ThemeProvider>
  )
}
