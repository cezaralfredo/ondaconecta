---
name: onda-cron-agent
description: Executa o ciclo editorial do Onda Conecta em cadência sustentável (2 a 3 guias práticos por semana em PT-BR): pesquisa pauta útil com fontes oficiais profundas, gera capa 16:9 WebP, redige em português natural, audita SEO/build e publica no Cloudflare.
---

# Onda Conecta — Skill de Ciclo Editorial Sustentável (onda-cron-agent)

Esta skill orquestra a publicação de novos guias práticos em **Português do Brasil (PT-BR)** nas **4 editorias oficiais** do Onda Conecta.

---

## 1. Cadência Sustentável (Qualidade > Volume)

- **Frequência ideal:** **2 a 3 artigos por semana** (ex.: segunda, quarta e sexta), alternando entre as 4 categorias:
  1. `IA na Prática`
  2. `Tecnologia & Dia a Dia`
  3. `Carreira & Negócios`
  4. `Vida Conectada`
- **Nunca publicar em massa** vários textos no mesmo dia nem gerar traduções automáticas `/en` ou `/es`.
- Sempre escolher a categoria que está há mais tempo sem atualização em `scripts/published-history.json` (salvo se o usuário pedir outra).

---

## 2. Etapas do Ciclo

1. **Curadoria (`onda-researcher`):** escolhe pauta da fila `scripts/editorial-queue.json` ou pesquisa tema prático atual no Brasil com pelo menos **2 URLs profundas oficiais verificadas (HTTP 200)**. Bloqueia qualquer tema médico/estético/investimento YMYL ou duplicado no histórico.
2. **Capa (`onda-designer`):** gera imagem editorial 16:9 limpa (sem texto sobreposto), converte para `1200x675` WebP em `public/images/blog-post/<slug>.webp` e cria `imageAlt` descritivo em português.
3. **Redação (`onda-writer`):** produz 1 artigo completo em PT-BR (`900–1.400` palavras), linguagem humana e direta, sem caixas ASCII, sem jargões `"E-E-A-T"` ou `"Key Takeaways"`, com exemplos práticos e `## Perguntas Frequentes`.
4. **Validação e Publicação (`onda-publisher`):** atualiza `scripts/published-history.json`, executa `npm run seo:audit`, `npm run build` e `npm run seo:audit:dist`, faz commit e `git push origin main` para deploy automático no Cloudflare Workers.

---

## 3. Resumo Final Obrigatório

Ao concluir, informar ao usuário:
- Título, categoria e caminho do arquivo `src/content/blog/<slug>.mdx`
- Contagem de palavras e lista das URLs profundas oficiais citadas
- Resultado de `seo:audit`, `build` e status do deploy
- Sugestão de 1 texto curto pronto para compartilhar no Telegram / LinkedIn / WhatsApp para gerar tráfego real
