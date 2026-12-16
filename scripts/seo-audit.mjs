import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const BLOG_DIR = path.join(ROOT, 'src', 'content', 'blog')
const PUBLIC_DIR = path.join(ROOT, 'public')
const DIST_DIR = path.join(ROOT, 'dist')
const HISTORY_PATH = path.join(ROOT, 'scripts', 'published-history.json')
const QUEUE_PATH = path.join(ROOT, 'scripts', 'editorial-queue.json')
const REDIRECTS_PATH = path.join(PUBLIC_DIR, '_redirects')

const VALID_CATEGORIES = new Set([
  'IA na Prática',
  'Tecnologia & Dia a Dia',
  'Carreira & Negócios',
  'Vida Conectada'
])

const NOMINAL_AUTHORS = new Set(['Bernardo Neto', 'Cezar Alfredo'])

const STOP_WORDS = new Set([
  'para', 'como', 'mais', 'menos', 'com', 'sem', 'sobre', 'entre', 'pelo', 'pela',
  'pelos', 'pelas', 'dos', 'das', 'nos', 'nas', 'por', 'que', 'uma', 'uns', 'umas',
  'brasil', 'brasileiros', 'brasileiras', 'brasileiro', 'brasileira', '2026', '2027',
  'novo', 'nova', 'novos', 'novas', 'guia', 'pratico', 'pratica', 'dia'
])

const args = new Set(process.argv.slice(2))
const CHECK_DIST = args.has('--dist')
const STRICT_NEW_ARTICLE_ID = 604
const MAX_HOME_HTML_BYTES = 350 * 1024

const errors = []
const warnings = []

function normalizeTokens(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter(tok => tok.length >= 3 && !STOP_WORDS.has(tok))
}

function jaccardSimilarity(tokensA, tokensB) {
  const setA = new Set(tokensA)
  const setB = new Set(tokensB)
  if (setA.size === 0 || setB.size === 0) return 0
  let intersection = 0
  for (const t of setA) {
    if (setB.has(t)) intersection++
  }
  const union = setA.size + setB.size - intersection
  return union === 0 ? 0 : intersection / union
}

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
  if (!match) return null
  const yamlBlock = match[1]
  const body = match[2]
  const data = {}
  for (const line of yamlBlock.split(/\r?\n/)) {
    const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/)
    if (!kv) continue
    let val = kv[2].trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    data[kv[1]] = val
  }
  return { data, body }
}

function isBareHomepageUrl(urlStr) {
  try {
    const u = new URL(urlStr)
    const p = u.pathname.replace(/\/+$/, '')
    return p === '' || p === '/'
  } catch {
    return false
  }
}

function auditMdxAndHistory() {
  const history = JSON.parse(fs.readFileSync(HISTORY_PATH, 'utf8'))

  // 1. Validate _redirects & astro.config.mjs protection
  if (!fs.existsSync(REDIRECTS_PATH)) {
    errors.push('Missing public/_redirects file for Cloudflare Workers Static Assets')
  } else {
    const redirectsContent = fs.readFileSync(REDIRECTS_PATH, 'utf8')
    if (!redirectsContent.includes('/en / 301') || !redirectsContent.includes('/es / 301')) {
      errors.push('public/_redirects must redirect /en and /es to / with 301')
    }
  }

  const astroConfigRaw = fs.readFileSync(path.join(ROOT, 'astro.config.mjs'), 'utf8')
  const redirectPagesBlock = astroConfigRaw.match(/const\s+redirectPages\s*=\s*\[([\s\S]*?)\]/)
  if (redirectPagesBlock && /['"]\/(?:categorias|ferramentas)['"]/.test(redirectPagesBlock[1])) {
    errors.push('astro.config.mjs redirectPages must NEVER exclude canonical PT-BR /categorias or /ferramentas from sitemap')
  }

  // 2. Scan all MDX files (PT-BR only)
  const mdxFiles = fs.readdirSync(BLOG_DIR).filter(f => f.endsWith('.mdx'))
  const slugSet = new Set(mdxFiles.map(f => f.replace(/\.mdx$/, '')))
  const seenIds = new Map()
  const parsedPosts = []

  for (const file of mdxFiles) {
    const fileSlug = file.replace(/\.mdx$/, '')
    const fullPath = path.join(BLOG_DIR, file)
    const raw = fs.readFileSync(fullPath, 'utf8')
    const parsed = parseFrontmatter(raw)

    if (/-(en|es)$/.test(fileSlug)) {
      errors.push(`[${file}] Portal is PT-BR only; remove EN/ES file`)
      continue
    }

    if (!parsed) {
      errors.push(`[${file}] Invalid or missing YAML frontmatter`)
      continue
    }

    const { data, body } = parsed
    const numericId = Number(data.id)
    if (!Number.isInteger(numericId) || numericId <= 0) {
      errors.push(`[${file}] Invalid frontmatter id: ${data.id}`)
    } else if (seenIds.has(numericId)) {
      errors.push(`[${file}] Duplicate id ${numericId} (also in ${seenIds.get(numericId)})`)
    } else {
      seenIds.set(numericId, file)
    }

    if (!data.title || !data.description || !data.category || !data.imageUrl) {
      errors.push(`[${file}] Missing required frontmatter fields (title/description/category/imageUrl)`)
    }

    if (data.category && !VALID_CATEGORIES.has(data.category)) {
      errors.push(`[${file}] Invalid category "${data.category}" (expected one of: ${[...VALID_CATEGORIES].join(', ')})`)
    }

    if (data.imageUrl && !data.imageUrl.startsWith('http')) {
      const imgPath = path.join(PUBLIC_DIR, data.imageUrl.replace(/^\//, ''))
      if (!fs.existsSync(imgPath)) {
        errors.push(`[${file}] Cover image not found on disk: ${data.imageUrl}`)
      }
    }

    if (data.slug && data.slug !== fileSlug) {
      errors.push(`[${file}] Frontmatter slug "${data.slug}" must match filename "${fileSlug}"`)
    }

    if (data.lang && data.lang !== 'pt') {
      errors.push(`[${file}] Expected lang: 'pt', got "${data.lang}"`)
    }

    if (!NOMINAL_AUTHORS.has(data.author)) {
      errors.push(`[${file}] Author must be a named editor (${[...NOMINAL_AUTHORS].join(' or ')}), got "${data.author}"`)
    }

    // Check ReadAlso & internal /blog/ links
    for (const m of body.matchAll(/<ReadAlso\s+slug="([^"]+)"/g)) {
      const target = m[1]
      if (!slugSet.has(target)) {
        errors.push(`[${file}] Broken <ReadAlso slug="${target}" />`)
      }
    }

    for (const m of body.matchAll(/\]\((\/(?:en\/|es\/)?blog\/([^)#\s]+))\)/g)) {
      const fullUrl = m[1]
      const target = m[2]
      if (fullUrl.endsWith('/')) {
        errors.push(`[${file}] Internal link must not have trailing slash: ${fullUrl}`)
      }
      if (!fullUrl.startsWith('/blog/')) {
        errors.push(`[${file}] Internal link must point to PT-BR /blog/<slug>, got ${fullUrl}`)
      }
      const cleanTarget = target.replace(/\/$/, '')
      if (!slugSet.has(cleanTarget)) {
        errors.push(`[${file}] Broken internal link (${fullUrl})`)
      }
    }

    // Quality hygiene across ALL articles: no ASCII boxes, no visible E-E-A-T jargon
    if (/```[\s\S]*?[┌┐└┘│─├┤┬┴┼][\s\S]*?```/.test(body)) {
      errors.push(`[${file}] Contains ASCII box-drawing code block (remove AI template artifact)`)
    }
    if (/\bE-E-A-T\b/.test(body)) {
      errors.push(`[${file}] Contains visible SEO jargon "E-E-A-T" in article body`)
    }

    // Validate Markdown GFM tables (blank lines around table + consistent column count)
    const bodyLines = body.split(/\r?\n/)
    for (let i = 0; i < bodyLines.length; i++) {
      if (/^\|\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(bodyLines[i])) {
        if (i === 0 || !bodyLines[i - 1].trim().startsWith('|')) {
          errors.push(`[${file}] Table separator at body line ${i + 1} has no header row immediately above it`)
          continue
        }
        const splitCols = row => row.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').length
        const expectedCols = splitCols(bodyLines[i - 1])
        if (splitCols(bodyLines[i]) !== expectedCols) {
          errors.push(`[${file}] Table separator column count mismatch at body line ${i + 1}`)
        }
        let j = i + 1
        while (j < bodyLines.length && bodyLines[j].trim().startsWith('|')) {
          if (splitCols(bodyLines[j]) !== expectedCols) {
            errors.push(`[${file}] Table row column count mismatch at body line ${j + 1}`)
          }
          j++
        }
        if (i - 2 >= 0 && bodyLines[i - 2].trim() !== '') {
          errors.push(`[${file}] Missing blank line before Markdown table near body line ${i}`)
        }
        if (j < bodyLines.length && bodyLines[j].trim() !== '') {
          errors.push(`[${file}] Missing blank line after Markdown table near body line ${j + 1}`)
        }
      }
    }

    // Strict quality gates for all new articles (id > 604)
    if (numericId > STRICT_NEW_ARTICLE_ID) {
      const wordCount = body.trim().split(/\s+/).filter(Boolean).length
      if (wordCount < 800) {
        errors.push(`[${file}] Thin content (${wordCount} words < 800 minimum)`)
      }
      if (!/##\s+Perguntas Frequentes/i.test(body)) {
        errors.push(`[${file}] Missing "## Perguntas Frequentes" section`)
      }
      // Require deep URLs for external citations (allow official single-purpose tool portals like celularseguro.mj.gov.br)
      const allowedPortalHosts = new Set(['celularseguro.mj.gov.br'])
      for (const m of body.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
        const extUrl = m[1]
        try {
          const parsedExt = new URL(extUrl)
          if (isBareHomepageUrl(extUrl) && !allowedPortalHosts.has(parsedExt.hostname)) {
            errors.push(`[${file}] Bare root homepage link not allowed in new articles: ${extUrl}`)
          }
        } catch {
          errors.push(`[${file}] Invalid external URL: ${extUrl}`)
        }
      }
    }

    parsedPosts.push({ file, slug: fileSlug, id: numericId, title: data.title || '' })
  }

  // 3. Anti-cannibalization check on pending items in editorial-queue.json
  const queue = JSON.parse(fs.readFileSync(QUEUE_PATH, 'utf8'))
  const historyCorpus = history.map(h => ({
    slug: h.slug,
    tokens: normalizeTokens(`${h.slug} ${h.title || ''}`)
  }))

  for (const [cat, items] of Object.entries(queue.categories || {})) {
    if (!VALID_CATEGORIES.has(cat)) {
      errors.push(`[Queue] Invalid category "${cat}" in scripts/editorial-queue.json`)
    }
    for (const item of items) {
      if (item.status !== 'pending') continue
      const candidateTokens = normalizeTokens(`${item.suggestedSlug || ''} ${item.topic || ''}`)
      for (const prev of historyCorpus) {
        if (item.suggestedSlug === prev.slug) {
          errors.push(`[Queue ${item.id}] Duplicate slug already in history: ${prev.slug}`)
          continue
        }
        const sim = jaccardSimilarity(candidateTokens, prev.tokens)
        if (sim >= 0.55) {
          errors.push(
            `[Queue ${item.id} (${cat})] High semantic overlap (${(sim * 100).toFixed(0)}%) with existing article "${prev.slug}"`
          )
        }
      }
    }
  }

  console.log(`Source audit complete: ${mdxFiles.length} PT-BR MDX files scanned.`)
}

function walkHtmlFiles(dir) {
  const results = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkHtmlFiles(full))
    } else if (entry.name.endsWith('.html')) {
      results.push(full)
    }
  }
  return results
}

function auditDistBuild() {
  if (!fs.existsSync(DIST_DIR)) {
    errors.push('dist/ directory not found; run npm run build before --dist audit')
    return
  }

  // 1. Check homepage size (< 350 KB) & PT-BR canonical pages
  const homePath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(homePath)) {
    errors.push('Missing built homepage: dist/index.html')
  } else {
    const size = fs.statSync(homePath).size
    if (size > MAX_HOME_HTML_BYTES) {
      errors.push(`Homepage bloat regression: dist/index.html is ${(size / 1024).toFixed(1)} KB (limit 350 KB)`)
    }
  }

  // Ensure /en and /es static pages are NOT generated (so Cloudflare _redirects serves HTTP 301)
  for (const legacyDir of ['en', 'es']) {
    if (fs.existsSync(path.join(DIST_DIR, legacyDir))) {
      errors.push(`Legacy dist/${legacyDir} directory must not exist (handled via 301 in public/_redirects)`)
    }
  }

  for (const ptPage of [path.join('categorias', 'index.html'), path.join('ferramentas', 'index.html')]) {
    const p = path.join(DIST_DIR, ptPage)
    if (!fs.existsSync(p)) {
      errors.push(`Missing canonical PT-BR page: dist/${ptPage}`)
    } else {
      const html = fs.readFileSync(p, 'utf8')
      if (!html.includes('lang="pt-BR"')) {
        errors.push(`Canonical PT-BR page dist/${ptPage} is missing lang="pt-BR"`)
      }
    }
  }

  // 2. Check all HTML files for duplicate brand title, unrendered Markdown tables & dirty FAQPage schema
  const htmlFiles = walkHtmlFiles(DIST_DIR)
  for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8')
    const rel = path.relative(DIST_DIR, file)
    if (html.includes('| Onda Conecta | Onda Conecta')) {
      errors.push(`[dist/${rel}] Duplicated brand suffix in <title>`)
    }
    if (/<p>[^<]*\|\s*:?-{3,}:?\s*\|/i.test(html)) {
      errors.push(`[dist/${rel}] Unrendered Markdown table leaked into HTML as raw <p>| ... | text`)
    }
    if (html.includes('FAQPage')) {
      const ldMatches = html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)
      for (const m of ldMatches) {
        if (!m[1].includes('FAQPage')) continue
        if (/Fontes & Referências|Fontes Consultadas|Sources & References|Fuentes & Referencias/i.test(m[1])) {
          errors.push(`[dist/${rel}] Corrupted FAQPage JSON-LD contains Fontes/Sources heading`)
        }
      }
    }
  }

  // 3. Check sitemap-0.xml
  const sitemapPath = path.join(DIST_DIR, 'sitemap-0.xml')
  if (!fs.existsSync(sitemapPath)) {
    errors.push('Missing dist/sitemap-0.xml')
  } else {
    const sitemap = fs.readFileSync(sitemapPath, 'utf8')
    if (/https:\/\/ondaconecta\.com\.br\/(en|es)(\/|<)/.test(sitemap)) {
      errors.push('Legacy /en or /es URL leaked into sitemap-0.xml')
    }
    if (/\/blog\/[a-z0-9-]+-(en|es)</.test(sitemap)) {
      errors.push('Suffixed /blog/*-en or *-es URL found in sitemap-0.xml')
    }
    if (!sitemap.includes('<loc>https://ondaconecta.com.br/categorias</loc>')) {
      errors.push('Missing canonical PT-BR <loc>https://ondaconecta.com.br/categorias</loc> in sitemap-0.xml')
    }
    if (!sitemap.includes('<loc>https://ondaconecta.com.br/ferramentas</loc>')) {
      errors.push('Missing canonical PT-BR <loc>https://ondaconecta.com.br/ferramentas</loc> in sitemap-0.xml')
    }
  }

  console.log(`Dist audit complete: ${htmlFiles.length} HTML files verified.`)
}

auditMdxAndHistory()
if (CHECK_DIST) {
  auditDistBuild()
}

if (warnings.length > 0) {
  console.warn('\nWarnings:')
  for (const w of warnings) console.warn(`  - ${w}`)
}

if (errors.length > 0) {
  console.error(`\nSEO Audit FAILED with ${errors.length} error(s):`)
  for (const e of errors) console.error(`  - ${e}`)
  process.exit(1)
}

console.log('\nSEO Audit PASSED with 0 errors.')
