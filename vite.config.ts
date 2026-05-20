import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: ['favicon.svg', 'logo-icon.svg', 'icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'Clarinet Learning Guide',
        short_name: 'Clarinet',
        description: 'Interactive clarinet fingering chart with scales, exercises, ear training, and metronome',
        theme_color: '#B87333',
        background_color: '#FAF9F7',
        display: 'standalone',
        display_override: ['fullscreen', 'standalone', 'browser'],
        orientation: 'portrait',
        start_url: '/',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/icon-512-maskable.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,json}']
      }
    })
  ]
})
