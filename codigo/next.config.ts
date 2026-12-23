import type { NextConfig } from 'next';

/** `npm run paginas` gera o site estático que o GitHub Pages publica. */
const paginas = process.env.PAGINAS === '1';

const nextConfig: NextConfig = {
  ...(paginas && {
    output: 'export',
    distDir: '.next-paginas',
    basePath: '/Daniel-Oliveira-Portifolio',
    images: { loader: 'custom', loaderFile: './src/fotos-paginas.ts', deviceSizes: [640, 1080, 1600], imageSizes: [320] },
  }),
};

export default nextConfig;
