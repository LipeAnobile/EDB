import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// URL pública do site, usada nas meta tags (WhatsApp exige URL absoluta na imagem de prévia).
// Na Vercel é detectada automaticamente; em outro host defina SITE_URL=https://seu-dominio
function siteUrl(mode: string) {
  const env = loadEnv(mode, process.cwd(), '');
  const raw =
    env.SITE_URL ||
    (env.VERCEL_PROJECT_PRODUCTION_URL && `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (env.VERCEL_URL && `https://${env.VERCEL_URL}`) ||
    '';
  return raw.replace(/\/$/, '');
}

export default defineConfig(({ mode }) => {
  const url = siteUrl(mode);
  return {
    plugins: [
      react(),
      {
        name: 'site-url',
        transformIndexHtml: (html) => html.replace(/%SITE_URL%/g, url),
      },
    ],
    build: { target: 'es2019', assetsInlineLimit: 0 },
    server: { host: true },
  };
});
