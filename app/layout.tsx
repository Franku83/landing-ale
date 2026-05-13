import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import WhatsAppFAB from '@/components/layout/WhatsAppFAB'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'AutoTune Pro | Tuning & Diagnóstico Automotriz',
  description:
    'Especialistas en tuning de motor, ECU remap y diagnóstico OBD2. +15 años de experiencia. Cotización gratis. Garantía en todos los trabajos.',
  keywords: [
    'tuning automotriz',
    'escaneo OBD2',
    'diagnóstico auto',
    'ECU remap',
    'mecánico especialista',
    'chip tuning',
  ],
  openGraph: {
    title: 'AutoTune Pro | Tuning & Diagnóstico Automotriz',
    description:
      'Especialistas en tuning de motor, ECU remap y diagnóstico OBD2. +15 años de experiencia.',
    type: 'website',
    locale: 'es_LA',
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'AutoRepair',
  name: 'AutoTune Pro',
  description: 'Especialistas en tuning de motor, ECU remap y diagnóstico OBD2.',
  telephone: '+1234567890',
  priceRange: '$$',
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-14:00'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Av. Mecánica 1234',
    addressLocality: 'Zona Industrial',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="bg-[#0a0a0a] text-neutral-100 antialiased">
        <Navbar />
        {children}
        <WhatsAppFAB />
      </body>
    </html>
  )
}
