const BASE = 'https://ondaconecta.com.br'
const errors = []

async function fetchStatus(url, redirect = 'manual') {
  const res = await fetch(url, { redirect })
  return { status: res.status, location: res.headers.get('location') || '', body: redirect === 'follow' ? await res.text() : '' }
}

async function main() {
  // 1. Core 200 homepage check (< 350 KB, pt-BR)
  const homeRes = await fetchStatus(`${BASE}/`, 'follow')
  if (homeRes.status !== 200) {
    errors.push(`Expected 200 on /, got ${homeRes.status}`)
  } else {
    const kb = Buffer.byteLength(homeRes.body, 'utf8') / 1024
    if (kb > 350) {
      errors.push(`Homepage / too large: ${kb.toFixed(1)} KB (max 350 KB)`)
    }
    if (homeRes.body.includes('| Onda Conecta | Onda Conecta')) {
      errors.push('Duplicated <title> brand suffix on /')
    }
    console.log(`OK / -> ${homeRes.status} (${kb.toFixed(1)} KB)`)
  }

  for (const asset of ['/robots.txt', '/sitemap-index.xml', '/ads.txt', '/rss.xml']) {
    const res = await fetchStatus(`${BASE}${asset}`, 'follow')
    if (res.status !== 200) {
      errors.push(`Expected 200 on ${asset}, got ${res.status}`)
    } else {
      console.log(`OK ${asset} -> 200`)
    }
  }

  // 1b. Canonical PT-BR pages must return 200 directly and render in pt-BR
  for (const ptRoute of ['/categorias', '/ferramentas', '/quem-somos', '/contato', '/servicos-ia']) {
    const manualRes = await fetchStatus(`${BASE}${ptRoute}`, 'manual')
    if (manualRes.status !== 200) {
      errors.push(`Expected direct 200 on PT-BR route ${ptRoute}, got ${manualRes.status} (location: "${manualRes.location}")`)
      continue
    }
    const followRes = await fetchStatus(`${BASE}${ptRoute}`, 'follow')
    if (!followRes.body.includes('lang="pt-BR"')) {
      errors.push(`PT-BR route ${ptRoute} is not rendering with lang="pt-BR"`)
    }
    console.log(`OK PT-BR ${ptRoute} -> 200 (lang="pt-BR")`)
  }

  const sitemapRes = await fetchStatus(`${BASE}/sitemap-0.xml`, 'follow')
  if (sitemapRes.status !== 200 || !sitemapRes.body.includes('<loc>https://ondaconecta.com.br/categorias</loc>')) {
    errors.push('Live sitemap-0.xml is missing <loc>https://ondaconecta.com.br/categorias</loc>')
  } else if (/https:\/\/ondaconecta\.com\.br\/(en|es)(\/|<)/.test(sitemapRes.body)) {
    errors.push('Live sitemap-0.xml still contains legacy /en or /es URLs')
  } else {
    console.log('OK sitemap-0.xml clean PT-BR only')
  }

  // 2. Canonical 301 redirects (www, trailing slash, legacy /en & /es -> PT-BR, consolidated sample)
  const redirectChecks = [
    ['https://www.ondaconecta.com.br/', 'https://ondaconecta.com.br/'],
    [`${BASE}/quem-somos/`, `${BASE}/quem-somos`],
    [`${BASE}/en`, `${BASE}/`],
    [`${BASE}/es`, `${BASE}/`],
    [`${BASE}/en/categories`, `${BASE}/categorias`],
    [`${BASE}/es/categorias`, `${BASE}/categorias`],
    [`${BASE}/en/blog/etias-ees-biometria-europa-regras-viagem-brasileiros-passaporte`, `${BASE}/blog/etias-ees-biometria-europa-regras-viagem-brasileiros-passaporte`],
    [`${BASE}/blog/modelos-pequenos-ia-slm-edge-ai-empresas`, `${BASE}/blog/small-language-models-slm-npu-ia-offline-empresas-brasil`]
  ]

  for (const [fromUrl, expectedLoc] of redirectChecks) {
    const res = await fetchStatus(fromUrl, 'manual')
    const resolvedLoc = res.location ? new URL(res.location, fromUrl).toString() : ''
    if (res.status !== 301 || resolvedLoc !== expectedLoc) {
      errors.push(`Redirect mismatch on ${fromUrl}: got ${res.status} -> "${res.location}", expected 301 -> "${expectedLoc}"`)
    } else {
      console.log(`OK 301 ${fromUrl} -> ${resolvedLoc}`)
    }
  }

  // 3. Pruned off-niche article must return real 404 (not Soft-404 redirect)
  const prunedRes = await fetchStatus(`${BASE}/blog/pdrn-dna-salmao-biorregeneracao-celular-estetica-pele-brasil`, 'manual')
  if (prunedRes.status !== 404) {
    errors.push(`Expected 404 on pruned off-niche article, got ${prunedRes.status}`)
  } else {
    console.log('OK 404 on pruned off-niche article')
  }

  // 4. Fresh pillar article 200 OK & clean FAQPage JSON-LD
  const sample = await fetchStatus(`${BASE}/blog/como-proteger-whatsapp-evitar-golpes-pix-guia-pratico`, 'follow')
  if (sample.status !== 200) {
    errors.push(`Sample article returned ${sample.status}`)
  } else {
    let faqDirty = false
    for (const m of sample.body.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      if (m[1].includes('FAQPage') && /Fontes & Referências|Fontes Consultadas/i.test(m[1])) {
        faqDirty = true
      }
    }
    if (faqDirty) {
      errors.push('Live FAQPage JSON-LD contains Fontes heading')
    } else {
      console.log('OK Live pillar article 200 & clean FAQPage JSON-LD')
    }
  }

  if (errors.length > 0) {
    console.error(`\nLive SEO Healthcheck FAILED (${errors.length}):`)
    for (const e of errors) console.error(`  - ${e}`)
    process.exit(1)
  }

  console.log('\nLive SEO Healthcheck PASSED.')
}

main().catch(err => {
  console.error(err)
  process.exit(1)
})
