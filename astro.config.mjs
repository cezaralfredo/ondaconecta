// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'
import sitemap from '@astrojs/sitemap'
import mdx from '@astrojs/mdx'
import react from '@astrojs/react'
import remarkGfm from 'remark-gfm'
import fs from 'node:fs'

// Carrega o histórico de publicações para sincronizar as datas exatas de última modificação (lastmod) no sitemap
/** @type {Record<string, string>} */
let slugToDate = {}
try {
  const historyData = JSON.parse(fs.readFileSync(new URL('./scripts/published-history.json', import.meta.url), 'utf8'))
  for (const item of historyData) {
    if (item.slug && item.publishedAt) {
      slugToDate[item.slug] = item.publishedAt
    }
  }
} catch (e) {
  console.warn('Could not load published-history for sitemap lastmod:', e)
}

export default defineConfig({
  site: process.env.SITE_URL || 'https://ondaconecta.com.br',
  trailingSlash: 'never',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt'],
    routing: {
      prefixDefaultLocale: false
    }
  },
  // Redirecionamentos 301 HTTP reais são gerenciados no Edge via public/_redirects (Cloudflare Workers Static Assets)
  redirects: {},
  integrations: [
    react(),
    mdx({
      remarkPlugins: [remarkGfm]
    }),
    sitemap({
      filter: page => {
        // Exclui áreas restritas e páginas de erro 404
        if (page.includes('/admin/') || page.includes('/private/') || page.includes('/404')) return false

        // Exclui URLs legadas de redirecionamento (nunca devem constar no sitemap segundo as diretrizes do Google Search Console)
        // IMPORTANTE: /categorias e /ferramentas são páginas canônicas PT-BR (200 OK) e devem permanecer no sitemap
        const redirectPages = [
          '/about',
          '/sobre',
          '/contact',
          '/contact-us',
          '/privacy',
          '/terms',
          '/categories',
          '/tools',
          '/herramientas',
          '/en',
          '/es',
          '/us',
          '/inteligencia-artificial',
          '/solucoes-ia'
        ]
        const cleanPath = new URL(page).pathname.replace(/\/$/, '')
        if (redirectPages.includes(cleanPath)) return false

        if (cleanPath.startsWith('/en/') || cleanPath.startsWith('/es/') || cleanPath.startsWith('/us/')) return false
        if (page.match(/\/blog\/[a-z0-9-]+-(en|es)\/?$/)) return false

        return true
      },
      customPages: [],
      serialize(item) {
        // Garante que a URL não termine com barra (exceto a raiz do domínio se aplicável)
        const parsed = new URL(item.url)
        if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
          parsed.pathname = parsed.pathname.slice(0, -1)
          item.url = parsed.toString()
        }

        const path = parsed.pathname

        // Homepage - highest priority
        if (path === '' || path === '/') {
          // @ts-expect-error - Valid sitemap changefreq value
          item.changefreq = 'daily'
          item.priority = 1.0
          item.lastmod = new Date()
        }
        // Artigos individuais do blog - sincroniza data precisa de modificação
        else if (path.includes('/blog/')) {
          // @ts-expect-error - Valid sitemap changefreq value
          item.changefreq = 'weekly'
          item.priority = 0.8

          const m = path.match(/\/blog\/([a-z0-9-]+)/)
          if (m) {
            const baseSlug = m[1]
            if (slugToDate[baseSlug]) {
              item.lastmod = new Date(slugToDate[baseSlug])
            } else {
              item.lastmod = new Date()
            }
          }
        }
        // Página de categorias canônica (/categorias)
        else if (path === '/categorias') {
          // @ts-expect-error - Valid sitemap changefreq value
          item.changefreq = 'daily'
          item.priority = 0.8
          item.lastmod = new Date()
        }
        // Página de ferramentas (/ferramentas)
        else if (path === '/ferramentas') {
          // @ts-expect-error - Valid sitemap changefreq value
          item.changefreq = 'weekly'
          item.priority = 0.7
          item.lastmod = new Date('2026-12-14T19:00:00-03:00')
        }
        // Demais páginas institucionais canônicas (Quem Somos, Contato, etc.)
        else {
          // @ts-expect-error - Valid sitemap changefreq value
          item.changefreq = 'weekly'
          item.priority = 0.6
          item.lastmod = new Date('2026-12-14T19:00:00-03:00')
        }

        return item
      }
    })
  ],
  output: 'static',
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto'
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
      minify: 'esbuild'
    },
    ssr: {
      noExternal: ['@radix-ui/*']
    }
  },
  markdown: {
    remarkPlugins: [remarkGfm],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
})
