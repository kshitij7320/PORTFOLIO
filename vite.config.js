import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createHelmetMiddleware } from './security/helmetHeaders.js'
import { syncVercelSecurityHeaders } from './security/syncVercelHeaders.js'

const DEFAULT_CANONICAL_ORIGIN = 'https://www.portfoliokshitij.online'

function helmetSecurityPlugin() {
  return {
    name: 'vite-helmet-security-plugin',
    configureServer(server) {
      server.middlewares.use(createHelmetMiddleware('dev'))
    },
    configurePreviewServer(server) {
      server.middlewares.use(createHelmetMiddleware('preview'))
    },
    buildStart() {
      // Keep vercel.json synchronized with Helmet.js headers during local builds
      if (!process.env.VERCEL) {
        syncVercelSecurityHeaders()
      }
    },
  }
}

function vercelSeoDomainPlugin(siteOrigin) {
  const todayIso = new Date().toISOString().slice(0, 10)

  return {
    name: 'vercel-seo-domain-plugin',
    transformIndexHtml(html) {
      return html
        .replaceAll(DEFAULT_CANONICAL_ORIGIN, siteOrigin)
        .replaceAll('__BUILD_DATE__', todayIso)
    },
    closeBundle() {
      const outDir = path.resolve(process.cwd(), 'dist')
      for (const fileName of ['robots.txt', 'sitemap.xml']) {
        const filePath = path.join(outDir, fileName)
        if (fs.existsSync(filePath)) {
          let content = fs.readFileSync(filePath, 'utf8')
          content = content.replaceAll(DEFAULT_CANONICAL_ORIGIN, siteOrigin)
          if (fileName === 'sitemap.xml') {
            content = content.replace(/<lastmod>[^<]+<\/lastmod>/, `<lastmod>${todayIso}</lastmod>`)
          }
          fs.writeFileSync(filePath, content, 'utf8')
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const rawOrigin =
    env.VITE_SITE_URL ||
    process.env.VITE_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : DEFAULT_CANONICAL_ORIGIN)

  const siteOrigin = rawOrigin.trim().replace(/\/+$/, '')

  return {
    plugins: [
      helmetSecurityPlugin(),
      react(),
      tailwindcss(),
      vercelSeoDomainPlugin(siteOrigin),
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'motion-vendor': ['motion'],
            'icons-vendor': ['lucide-react'],
          },
        },
      },
    },
  }
})
