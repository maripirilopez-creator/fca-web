import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Federación Cubana de Ajedrez',
  description:
    'Sitio oficial de la Federación Cubana de Ajedrez. 49 Grandes Maestros, directorio de jugadores, ranking nacional, torneos y más.',
  keywords: [
    'ajedrez Cuba',
    'Federación Cubana de Ajedrez',
    'FCA',
    'Capablanca',
    'ranking ajedrez',
    'torneos ajedrez Cuba',
    'grandes maestros Cuba',
  ],
  authors: [{ name: 'Federación Cubana de Ajedrez' }],
  openGraph: {
    title: 'Federación Cubana de Ajedrez',
    description: 'Directorio nacional, ranking Elo, torneos y la herencia de Capablanca.',
    locale: 'es_CU',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Mono:wght@400;500&family=DM+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}
