import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from './components/providers/theme-provider';

// Configuration de la police Inter avec les sous-ensembles latin et latin-ext
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-inter',
});

// Configuration du viewport pour le mode PWA
const APP_NAME = "Portfolio Ouiam El Kansouli";
const APP_DEFAULT_TITLE = "Ouiam El Kansouli | Développeuse Full Stack";
const APP_DESCRIPTION = "Développeuse Full Stack passionnée par la création d'applications web modernes et performantes.";

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f0e17' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: {
    default: 'Ouiam El Kansouli | Développeuse Full Stack',
    template: '%s | Ouiam El Kansouli',
  },
  description: 'Développeuse Full Stack passionnée par la création d\'applications web modernes et performantes. Découvrez mon portfolio et mes projets.',
  keywords: ['développeuse', 'full stack', 'react', 'next.js', 'node.js', 'portfolio', 'maroc', 'casablanca'],
  authors: [{ name: 'Ouiam El Kansouli' }],
  creator: 'Ouiam El Kansouli',
  publisher: 'Ouiam El Kansouli',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    url: 'https://ouiamelkansouli.com',
    siteName: 'Ouiam El Kansouli',
    title: 'Ouiam El Kansouli | Développeuse Full Stack',
    description: 'Développeuse Full Stack passionnée par la création d\'applications web modernes et performantes.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Ouiam El Kansouli - Développeuse Full Stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ouiam El Kansouli | Développeuse Full Stack',
    description: 'Développeuse Full Stack passionnée par la création d\'applications web modernes et performantes.',
    creator: '@votrepseudo',
    images: ['/images/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png' },
    ],
    other: [
      {
        rel: 'mask-icon',
        url: '/safari-pinned-tab.svg',
        color: '#8a4fff',
      },
    ],
  },
  manifest: '/manifest.json',
  applicationName: APP_NAME,
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: APP_DEFAULT_TITLE,
  },
  formatDetection: {
    telephone: true,
  },
  appleMobileWebAppCapable: 'yes',
  appleMobileWebAppStatusBarStyle: 'default',
  appleMobileWebAppTitle: APP_DEFAULT_TITLE,
};

interface RootLayoutProps {
  children: React.ReactNode;
  params: { locale: string };
}

export default function RootLayout({
  children,
  params: { locale },
}: RootLayoutProps) {
  return (
    <html lang={locale || 'fr'} className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <body className="antialiased bg-background text-text transition-colors duration-300 font-sans">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
