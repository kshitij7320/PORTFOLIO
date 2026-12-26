import fs from 'node:fs'
import path from 'node:path'
import { extractProductionHelmetHeaders } from './helmetHeaders.js'

export function syncVercelSecurityHeaders(rootDir = process.cwd()) {
  const vercelConfigPath = path.join(rootDir, 'vercel.json')
  const helmetHeaders = extractProductionHelmetHeaders()

  const vercelConfig = {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    framework: 'vite',
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    headers: [
      {
        source: '/(.*)',
        headers: helmetHeaders,
      },
      {
        source: '/assets/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source:
          '/(og-banner\\.png|og-banner\\.svg|favicon\\.svg|favicon-32x32\\.png|apple-touch-icon\\.png|icon-192\\.png|icon-512\\.png)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
          {
            key: 'Cross-Origin-Resource-Policy',
            value: 'cross-origin',
          },
        ],
      },
      {
        source: '/(robots\\.txt|sitemap\\.xml|site\\.webmanifest|llms\\.txt)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, must-revalidate',
          },
        ],
      },
    ],
    rewrites: [
      {
        source:
          '/((?!assets/|robots\\.txt|sitemap\\.xml|site\\.webmanifest|llms\\.txt|favicon\\.svg|favicon-32x32\\.png|apple-touch-icon\\.png|icon-192\\.png|icon-512\\.png|og-banner\\.png|og-banner\\.svg).*)',
        destination: '/index.html',
      },
    ],
  }

  const nextJson = JSON.stringify(vercelConfig, null, 2) + '\n'
  const prevJson = fs.existsSync(vercelConfigPath)
    ? fs.readFileSync(vercelConfigPath, 'utf8')
    : ''

  if (nextJson !== prevJson) {
    fs.writeFileSync(vercelConfigPath, nextJson, 'utf8')
  }

  return helmetHeaders
}

// Allow direct CLI execution: `node security/syncVercelHeaders.js`
if (import.meta.url === `file://${process.argv[1]}`) {
  const headers = syncVercelSecurityHeaders()
  console.log(`Synced ${headers.length} Helmet.js security headers into vercel.json`)
}
