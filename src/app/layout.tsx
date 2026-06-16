import type { Metadata } from 'next'
import '../app/globals.css'
import Navbar from '@/components/Navbar'
import Cursor from '@/components/Cursor'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Trendo | Scroll. Discover. Shop.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,800;1,400;1,800&family=DM+Sans:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="ambient-glow glow-1" />
        <div className="ambient-glow glow-2" />
        <Cursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
