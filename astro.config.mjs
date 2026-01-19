// @ts-check
import { defineConfig } from 'astro/config';

import vue from '@astrojs/vue';
import tailwindcss from '@tailwindcss/vite';
import AstroPWA from '@vite-pwa/astro';

// https://astro.build/config
export default defineConfig({
  site: 'https://wedding.fadl.info',
  integrations: [
    vue(),
    AstroPWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Mohamed & Omnia Wedding',
        short_name: 'M ♡ O Wedding',
        description: 'Wedding invitation for Mohamed & Omnia - June 1, 2026',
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
            type: 'image/png'
          },
          {
            src: '/favicon/web-app-manifest-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        navigateFallback: '/',
        globPatterns: ['**/*.{css,js,html,png,ico,txt,woff2}'],
        globIgnores: ['**/favicon/*.svg']
      }
    })
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});