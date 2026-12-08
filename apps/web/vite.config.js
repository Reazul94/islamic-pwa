import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@islamic/core': path.resolve(__dirname, '../../packages/core/src/index.js'),
      '@islamic/localization': path.resolve(__dirname, '../../packages/localization/src/index.js'),
      '@islamic/utils': path.resolve(__dirname, '../../packages/utils/src/index.js'),
      '@islamic/data': path.resolve(__dirname, '../../packages/data'),
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'pwa-192x192.png', 'pwa-512x512.png'],
      manifest: {
        name: 'Noor Al-Hayah — Islamic Lifestyle Super App',
        short_name: 'Noor Al-Hayah',
        description: 'Comprehensive offline-first Islamic Lifestyle Application',
        theme_color: '#059669',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ],
})
