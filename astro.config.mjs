// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import { AstroPWAIntegration } from '@vite-pwa/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://wedding.fadl.info',
  integrations: [
    vue(),
    AstroPWAIntegration({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mohamed & Omnia Anniversary',
        short_name: 'M ♡ O Anniversary',
        description: 'Wedding anniversary for Mohamed & Omnia - June 1, 2026',
        theme_color: '#0a0a0f',
        background_color: '#0a0a0f',
        display: 'standalone',
        icons: [
          {
            src: '/favicon/web-app-manifest-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/favicon/web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      generateSW: {
        navigateFallback: '/',
        globPatterns: ['**/*.{css,js,html,png,ico,txt,woff2,webp}'],
        globIgnores: ['**/favicon/*.svg']
      }
    })
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});