import React from "react"
import type { Metadata } from 'next'
import { IBM_Plex_Sans, Space_Grotesk, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { PHONE_E164, SITE_URL } from '@/lib/site-config'

const _ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});
const _spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
});
const _geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: '/' },
  title: 'QUIMPRO — Thinner y solventes químicos | Lima Este, Perú',
  description:
    'QUIMPRO: 20+ años ofreciendo thinner acrílico, aguarrás, alcohol isopropílico y solventes industriales. ISO 9001:2015. Entrega en Lima Este y envío a todo Perú.',
  keywords: [
    'comprar thinner Lima',
    'solventes químicos Perú',
    'productos químicos Lima Este',
    'thinner acrílico Lima',
    'alcohol isopropílico Perú',
  ],
  authors: [{ name: 'QUIMPRO' }],
  openGraph: {
    title: 'QUIMPRO — Thinner y solventes químicos | Lima Este, Perú',
    description:
      'QUIMPRO: 20+ años ofreciendo thinner acrílico, aguarrás, alcohol isopropílico y solventes industriales. ISO 9001:2015.',
    siteName: 'QUIMPRO',
    type: 'website',
    url: SITE_URL,
    images: [
      {
        url: '/logo.jpg',
        width: 800,
        height: 600,
        alt: 'QUIMPRO Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'QUIMPRO — Thinner y solventes químicos',
    description:
      '20+ años de experiencia en solventes químicos. Compra thinner en Lima Este y recibe asesoría técnica.',
  },
  icons: {
    icon: '/logo.jpg',
    apple: '/logo.jpg',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <head>
        <meta name="google-site-verification" content="DUa0F_qEqnOO26R-sI4W7WdnCkgLjOIqtCanGNRgUNc" />
      </head>
      <body className={`${_ibmPlexSans.variable} ${_spaceGrotesk.variable} ${_geistMono.variable} font-sans antialiased`}>
        {/* Organization JSON-LD for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "QUIMPRO",
              url: SITE_URL,
              logo: `${SITE_URL}/logo.jpg`,
              sameAs: [
                "https://www.facebook.com/quimicaproceres",
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Lima Este",
                addressLocality: "Lima",
                addressCountry: "PE"
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: PHONE_E164,
                  contactType: "sales",
                  areaServed: "PE"
                }
              ]
            })
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
