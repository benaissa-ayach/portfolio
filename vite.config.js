import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

const escapeAttribute = (value) => value.replace(/[&"<>]/g, (character) => ({
  '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;',
})[character])

function pageMetadata(base, configuredUrl) {
  const siteUrl = configuredUrl?.trim()
  const url = siteUrl ? new URL(siteUrl.endsWith('/') ? siteUrl : siteUrl + '/') : null
  if (url && !['https:', 'http:'].includes(url.protocol)) throw new Error('VITE_SITE_URL must be an HTTP(S) URL.')
  const image = url ? new URL('og-image.jpg', url).href : base + 'og-image.jpg'

  return {
    name: 'portfolio-pages',
    transformIndexHtml(html) {
      const tags = [
        '<meta property="og:image" content="' + escapeAttribute(image) + '" />',
        '<meta property="og:image:alt" content="Benaissa Ayach, Junior Full Stack Web Developer" />',
      ]
      if (url) {
        tags.push('<link rel="canonical" href="' + escapeAttribute(url.href) + '" />')
        tags.push('<meta property="og:url" content="' + escapeAttribute(url.href) + '" />')
      }
      return html.replace('<!-- portfolio-metadata -->', tags.join('\n    '))
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html']
        if (!index || typeof index.source !== 'string') return
        const source = index.source
          .replace('<div id="root">', '<div id="root" data-not-found="true">')
          .replace(/<title>.*?<\/title>/, '<title>Page not found — Benaissa Ayach</title>')
          .replace(/^\s*<(?:meta property="og:[^"]*"|link rel="canonical")[^>]*>/gm, '')
          .replace('</head>', '<meta name="robots" content="noindex" />\n  </head>')
        this.emitFile({ type: 'asset', fileName: '404.html', source })
      },
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const subpath = env.VITE_BASE_PATH?.trim().replace(/^\/+|\/+$/g, '')
  const base = subpath ? '/' + subpath + '/' : '/'
  return {
    base,
    plugins: [react(), pageMetadata(base, env.VITE_SITE_URL)],
  }
})
