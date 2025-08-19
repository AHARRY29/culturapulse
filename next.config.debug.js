/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration ultra-minimale pour debug
  reactStrictMode: false,
  swcMinify: false,
  
  // Désactiver l'optimisation des images
  images: {
    unoptimized: true
  },
  
  // Désactiver TypeScript checking au build
  typescript: {
    ignoreBuildErrors: true,
  },
  
  // Désactiver ESLint au build
  eslint: {
    ignoreDuringBuilds: true,
  }
};

module.exports = nextConfig;
