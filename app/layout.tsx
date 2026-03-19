import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cuotify — Organizá tus finanzas y pagos en un solo lugar',
  description:
    'Registrá préstamos, llevá el control de tus deudas, visualizá vencimientos y recibí notificaciones automáticas. Todo desde tu celular.',
  keywords: ['préstamos', 'deudas', 'finanzas personales', 'cuotas', 'pagos', 'Argentina'],
  openGraph: {
    title: 'Cuotify',
    description: 'Organizá tus finanzas y pagos en un solo lugar',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} min-h-full flex flex-col antialiased`}>{children}</body>
    </html>
  );
}
