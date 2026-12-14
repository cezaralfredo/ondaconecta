---
name: onda-publisher
description: Publica novos artigos em PT-BR no Onda Conecta, validando frontmatter, links internos, ausência de caixas ASCII/jargões, build estático do Astro e deploy contínuo via Git para Cloudflare Workers.
---

# Onda Conecta — Skill de Publicação (onda-publisher)

Esta skill valida, salva e publica artigos **exclusivamente em Português do Brasil (PT-BR)** no repositório do Onda Conecta, acionando o deploy automático para o **Cloudflare Workers Static Assets** via GitHub Actions.

---

## 1. Regras do Arquivo MDX (PT-BR Único)

- Salve apenas um arquivo por artigo: `src/content/blog/<slug>.mdx`.
- **Não gere** arquivos `-en.mdx` nem `-es.mdx`.
- `category` deve ser estritamente uma das **4 categorias oficiais**:
  - `IA na Prática`
  - `Tecnologia & Dia a Dia`
  - `Carreira & Negócios`
  - `Vida Conectada`
- `author` deve ser `Bernardo Neto` ou `Cezar Alfredo`.
- `imageUrl` deve apontar para uma capa WebP 16:9 (1200×675) existente em `public/images/blog-post/<slug>.webp`.
- `readTime` calculado como `Math.max(1, Math.ceil(palavras / 200))`.

---

## 2. Portão de Qualidade Obrigatório (Zero-Error Policy)

Antes de qualquer commit/push:
1. Atualize `scripts/published-history.json` com o novo artigo (`id`, `slug`, `category`, `publishedAt`, `sources`).
2. Execute `npm run seo:audit` (valida categorias, mínimo de 800 palavras, autoria nominal, links internos `/blog/<slug>` sem quebrados, ausência de caixas ASCII, ausência de `"E-E-A-T"` visível e ausência de links de fonte apontando apenas para homepages).
3. Execute `npm run build` e `npm run seo:audit:dist`.
4. Se qualquer comando retornar erro, interrompa e corrija antes de commitar.

---

## 3. Commit e Deploy Contínuo

```bash
git add src/content/blog/<slug>.mdx public/images/blog-post/<slug>.webp scripts/published-history.json
git commit -m "feat(blog): publicar <slug>"
git push origin main
```

O push na branch `main` dispara automaticamente `.github/workflows/deploy.yml`, que roda `seo:audit`, `build`, `seo:audit:dist` e `npx cf deploy ./dist --force`.
