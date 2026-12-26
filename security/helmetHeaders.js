import helmet from 'helmet'

const PUBLIC_EMBEDDABLE_ASSET_REGEX =
  /^\/(og-banner\.png|og-banner\.svg|favicon\.svg|favicon-32x32\.png|apple-touch-icon\.png|icon-192\.png|icon-512\.png)$/

const PERMISSIONS_POLICY_VALUE =
  'camera=(), geolocation=(), microphone=(), payment=(), usb=(), interest-cohort=()'

/**
 * Builds Helmet v8 options tailored to each runtime environment:
 * - 'dev': Vite dev server (allows Vite React HMR inline preamble & WebSocket)
 * - 'preview': Local HTTP production preview (strict script-src 'self', no HTTPS force-upgrade on localhost)
 * - 'production': Vercel HTTPS Edge production (strict script-src 'self', HSTS preload, upgrade-insecure-requests)
 */
export function getHelmetOptions(mode = 'production') {
  const isDev = mode === 'dev'
  const isHttpsProd = mode === 'production'

  const scriptSrc = isDev ? ["'self'", "'unsafe-inline'"] : ["'self'"]
  const connectSrc = isDev
    ? ["'self'", 'https://api.github.com', 'ws:', 'wss:']
    : ["'self'", 'https://api.github.com']

  return {
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc,
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        connectSrc,
        mediaSrc: ["'self'"],
        manifestSrc: ["'self'"],
        workerSrc: ["'self'", 'blob:'],
        objectSrc: ["'none'"],
        baseUri: ["'none'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        ...(isHttpsProd ? { upgradeInsecureRequests: [] } : {}),
      },
    },
    crossOriginEmbedderPolicy: false,
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
    crossOriginResourcePolicy: { policy: 'same-origin' },
    originAgentCluster: true,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    strictTransportSecurity: isHttpsProd
      ? {
          maxAge: 31536000,
          includeSubDomains: true,
          preload: true,
        }
      : false,
    xContentTypeOptions: true,
    xDnsPrefetchControl: { allow: true },
    xDownloadOptions: true,
    xFrameOptions: { action: 'deny' },
    xPermittedCrossDomainPolicies: { permittedPolicies: 'none' },
    xXssProtection: false,
  }
}

/**
 * Connect/Vite-compatible middleware wrapping Helmet.js + Permissions-Policy
 * and allowing cross-origin embedding specifically for public OG/icon images.
 */
export function createHelmetMiddleware(mode = 'production') {
  const helmetMiddleware = helmet(getHelmetOptions(mode))

  return function portfolioSecurityMiddleware(req, res, next) {
    helmetMiddleware(req, res, (err) => {
      if (err) return next(err)

      res.setHeader('Permissions-Policy', PERMISSIONS_POLICY_VALUE)

      const pathname = (req.url || '/').split('?')[0]
      if (PUBLIC_EMBEDDABLE_ASSET_REGEX.test(pathname)) {
        res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
      }

      next()
    })
  }
}

/**
 * Executes real Helmet.js middleware against a synthetic Node response
 * to extract the exact HTTP security headers for static CDN configs (vercel.json).
 */
export function extractProductionHelmetHeaders() {
  const middleware = helmet(getHelmetOptions('production'))
  const captured = new Map()

  const mockReq = { url: '/', method: 'GET', headers: {} }
  const mockRes = {
    setHeader(name, value) {
      captured.set(String(name), Array.isArray(value) ? value.join(', ') : String(value))
    },
    getHeader(name) {
      return captured.get(String(name))
    },
    removeHeader(name) {
      captured.delete(String(name))
    },
  }

  middleware(mockReq, mockRes, () => {})
  captured.set('Permissions-Policy', PERMISSIONS_POLICY_VALUE)

  return Array.from(captured.entries()).map(([key, value]) => ({ key, value }))
}
