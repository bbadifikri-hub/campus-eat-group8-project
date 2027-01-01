import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: 'autoUpdate',
    manifest: {
      name: 'CampusEats Group 8',
      short_name: 'CampusEats',
      start_url: '/',
      display: 'standalone',
      theme_color: '#0f766e',
      icons: [
        { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
    },
    workbox: {
      navigateFallback: '/index.html',
      runtimeCaching: [
        // Feature: Ramadan pre-order · owner 2414771
        {
          urlPattern: /\/api\/shop-2414771\.json$/,
          handler: 'StaleWhileRevalidate',
          options: { cacheName: 'ramadan' },
        },
        // each member adds their own block here
      ],
    },
  })],
})