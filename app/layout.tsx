import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import CosmicBadge from '@/components/CosmicBadge'
import { getLocations } from '@/lib/cosmic'
import { getReserveTarget, RESTAURANT_NAME } from '@/lib/utils'

export const metadata: Metadata = {
  title: {
    default: `${RESTAURANT_NAME} | Opening Soon`,
    template: `%s | ${RESTAURANT_NAME}`,
  },
  description:
    'Fresh, seasonal food made with love. Join us for our grand opening and reserve your table today.',
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locations = await getLocations()
  const reserve = getReserveTarget(locations)
  const bucketSlug = process.env.COSMIC_BUCKET_SLUG as string

  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🍽️</text></svg>"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Console capture script for dashboard debugging */}
        <script src="/dashboard-console-capture.js" />
      </head>
      <body className="flex min-h-screen flex-col bg-cream font-sans text-espresso antialiased">
        <Header reserveHref={reserve.href} reserveExternal={reserve.external} />
        <main className="flex-1">{children}</main>
        <Footer
          location={locations[0]}
          reserveHref={reserve.href}
          reserveExternal={reserve.external}
        />
        <CosmicBadge bucketSlug={bucketSlug} />
      </body>
    </html>
  )
}