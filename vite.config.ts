import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { defineConfig } from 'vitest/config'

/** Allows only our own files. Build only, because the dev server needs inline scripts. */
function contentSecurityPolicy(): Plugin {
  return {
    name: 'content-security-policy',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        injectTo: 'head-prepend',
        attrs: {
          'http-equiv': 'Content-Security-Policy',
          content:
            "default-src 'self'; img-src 'self' blob: data:; object-src 'none'; base-uri 'none'; form-action 'none'",
        },
      },
    ],
  }
}

export default defineConfig({
  // Relative paths let the same build work at a domain root or in a subfolder.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    contentSecurityPolicy(),
    VitePWA({
      // 'prompt' without a prompt: a new version waits until the app is closed,
      // so an update can never interrupt a run.
      registerType: 'prompt',
      injectRegister: 'script-defer',
      includeAssets: ['icon.svg'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,woff2}'] },
      manifest: {
        name: 'ይሉኝታ',
        short_name: 'ይሉኝታ',
        description: 'A comedy game about surviving Ethiopian social pressure.',
        lang: 'am',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f6b81c',
        theme_color: '#f6b81c',
        icons: [{ src: 'icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
    }),
  ],
  test: { include: ['src/**/*.test.ts'] },
})
