import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { tanstackRouter } from '@tanstack/router-plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    // Must come before the React plugin.
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      // Registered from src/lib/pwa.ts, which also checks for updates when the app comes back.
      injectRegister: false,
      includeAssets: ['favicon.ico', 'dewly-mark.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Dewly',
        short_name: 'Dewly',
        description: 'Calm plant care with smart watering and fertilizer schedules.',
        lang: 'en',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        // Manifest JSON can't read CSS variables: these mirror `primary` and `bg` in src/styles/tokens.css.
        theme_color: '#0E3A25',
        background_color: '#E9EFE8',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: 'maskable-icon-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2}'],
        // iOS reads its launch screen at install time; no need to precache eleven of them.
        globIgnores: ['**/apple-splash-*.png'],
        // Push and notification taps live in a plain script next to the generated worker.
        importScripts: ['push-sw.js'],
      },
    }),
  ],
  build: {
    rollupOptions: {
      output: {
        // Libraries change far less often than the app, so they get their own long-lived
        // chunks: after a deploy the installed app re-downloads only the app code.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (/[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/.test(id)) return 'react'
          if (/[\\/]node_modules[\\/](@supabase|iceberg-js)[\\/]/.test(id)) return 'supabase'
          if (/[\\/]node_modules[\\/]@tanstack[\\/]/.test(id)) return 'tanstack'
          if (/[\\/]node_modules[\\/](zod|react-hook-form|@hookform)[\\/]/.test(id)) return 'forms'
        },
      },
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
