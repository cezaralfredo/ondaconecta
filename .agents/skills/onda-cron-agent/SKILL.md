---
name: onda-cron-agent
description: Executa o ciclo editorial do Onda Conecta na cadência fixa de 3 artigos por semana em PT-BR (2 Onda Quente com serviço prático + 1 Guia Perene), pesquisando pautas de grande alcance com fontes oficiais profundas, gerando capa 16:9 WebP, redigindo em português natural, auditando SEO/build e publicando no Cloudflare.
---

# Onda Conecta — Skill de Ciclo Editorial Sustentável (onda-cron-agent)

Esta skill orquestra a publicação de novos guias práticos em **Português do Brasil (PT-BR)** nas **4 editorias oficiais** do Onda Conecta.

---

## 1. Cadência Fixa: 3 Artigos por Semana (Mix 2 + 1)

- **Ritmo oficial:** exatamente **3 artigos por semana** (sugestão: **Segunda, Quarta e Sexta**), alternando entre as 4 categorias:
  1. `IA na Prática`
  2. `Tecnologia & Dia a Dia`
  3. `Carreira & Negócios`
  4. `Vida Conectada`
- **Mix semanal obrigatório (2 Onda Quente + 1 Perene):**
  - **2 artigos de Onda Quente com Serviço Prático** (pauta em alta hoje/esta semana no Brasil identificada pelo radar de grande alcance da `onda-researcher` — Google Trends BR, WABetaInfo, Agência Brasil, blogs oficiais de IA, Melhores Destinos, G1/Tecnoblog — convertida em guia passo a passo + fontes oficiais profundas).
  - **1 artigo Perene (Evergreen)** (dúvida de busca contínua o ano inteiro, puxada de `scripts/editorial-queue.json` ou Search Console).
- **Regras de controle:**
  - **Nunca publicar em massa** vários textos no mesmo dia nem gerar traduções `/en` ou `/es`.
  - Consultar `scripts/published-history.json` para selecionar a categoria há mais tempo sem publicação (salvo indicação manual do usuário) e garantir zero sobreposição temática.

---

## 2. Etapas do Ciclo

1. **Curadoria (`onda-researcher`):** define se a rodada é **Onda Quente (Serviço Prático)** ou **Guia Perene (Evergreen)** conforme o mix 2+1 da semana, pesquisa no radar de grande alcance da editoria escolhida e valida pelo menos **2 URLs profundas oficiais (HTTP 200)**. Bloqueia qualquer tema médico/estético/investimento YMYL ou duplicado no histórico.
2. **Capa (`onda-designer`):** gera imagem editorial 16:9 limpa (sem texto sobreposto ou logos), converte para `1200x675` WebP em `public/images/blog-post/<slug>.webp` e cria `imageAlt` descritivo em português.
3. **Redação (`onda-writer`):** produz 1 artigo completo em PT-BR (`900–1.400` palavras), linguagem humana e direta, com valor prático real (passo a passo, tabela comparativa ou checklist), sem caixas ASCII, sem jargões `"E-E-A-T"` ou `"Key Takeaways"`, com 1–2 links internos válidos (`/blog/<slug>`) e seção `## Perguntas Frequentes`.
4. **Validação e Publicação (`onda-publisher`):** atualiza `scripts/published-history.json` (incluindo o campo `type: "onda-quente" | "perene"`), executa `npm run seo:audit`, `npm run build` e `npm run seo:audit:dist`, faz commit e `git push origin main` para deploy automático no Cloudflare Workers.

---

## 3. Resumo Final Obrigatório

Ao concluir, informar ao usuário:
- Título, categoria, tipo da pauta (`Onda Quente` ou `Perene`) e caminho do arquivo `src/content/blog/<slug>.mdx`
- Contagem de palavras e lista das URLs profundas oficiais citadas (HTTP 200)
- Resultado de `seo:audit`, `build` e status do deploy
- Sugestão de 1 texto curto pronto para compartilhar no Telegram / WhatsApp / LinkedIn / Pinterest para impulsionar tráfego real
