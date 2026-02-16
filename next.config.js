/** @type {import('next').NextConfig} */
const nextConfig = {
  // Activer le mode strict de React
  reactStrictMode: true,
  
  // Configuration pour les images
  images: {
    // Domaines autorisés pour les images externes (utiliser remotePatterns au lieu de domains pour la sécurité)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'source.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'pbs.twimg.com',
      },
      {
        protocol: 'https',
        hostname: 'platform-lookaside.fbsbx.com',
      },
      {
        protocol: 'https',
        hostname: 'scontent.fcmn1-1.fna.fbcdn.net',
      },
    ],
    // Formats d'images modernes
    formats: ['image/avif', 'image/webp'],
    // Tailles d'images par défaut
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    // Tailles d'images pour le composant Image
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  
  // Configuration des en-têtes de sécurité
  async headers() {
    return [
      {
        // Appliquer ces en-têtes à tous les chemins
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  
  // Configuration de la compilation
  compiler: {
    // Activer les composants stylisés avec styled-components
    styledComponents: true,
    // Activer la suppression du code mort
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error'] } : false,
  },
  
  // Configuration pour le chargement des modules
  modularizeImports: {
    '@heroicons/react/outline': {
      transform: '@heroicons/react/outline/{{member}}',
    },
    '@heroicons/react/solid': {
      transform: '@heroicons/react/solid/{{member}}',
    },
  },
  
  // Configuration pour la régénération statique incrémentielle (ISR)
  experimental: {
    // Activer les optimisations de police
    optimizeFonts: true,
    // Activer les optimisations d'images
    optimizeCss: true,
    // Activer la restauration du défilement
    scrollRestoration: true,
  },
  
  // Configuration pour la compression des fichiers statiques
  compress: true,
  
  // Configuration pour la gestion des erreurs
  onDemandEntries: {
    // Garder les pages en mémoire pendant 25 secondes (valeur par défaut)
    maxInactiveAge: 25 * 1000,
    // Nombre de pages à conserver en mémoire
    pagesBufferLength: 5,
  },
  
  // Configuration pour les redirections et réécritures
  async redirects() {
    return [
      {
        source: '/github',
        destination: 'https://github.com/username',
        permanent: true,
      },
      {
        source: '/linkedin',
        destination: 'https://linkedin.com/in/username',
        permanent: true,
      },
    ];
  },
  
  // Configuration pour les réécritures d'URL
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://api.example.com/:path*',
      },
    ];
  },
  
  // Configuration pour les variables d'environnement
  env: {
    SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    GA_TRACKING_ID: process.env.NEXT_PUBLIC_GA_TRACKING_ID || '',
  },
};

// En-têtes de sécurité
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'X-XSS-Protection',
    value: '1; mode=block',
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self';",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live https://vercel.com https://va.vercel-scripts.com;",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;",
      "img-src 'self' data: blob: https:;",
      "font-src 'self' https://fonts.gstatic.com data:;",
      "connect-src 'self' https://vitals.vercel-insights.com https://*.vercel-insights.com;",
      "frame-ancestors 'none';",
      "form-action 'self';",
      "upgrade-insecure-requests;"
    ].join(' ').replace(/\s{2,}/g, ' ').trim(),
  },
];

module.exports = nextConfig;
