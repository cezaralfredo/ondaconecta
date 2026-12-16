---
name: onda-writer
description: Redige guias práticos, tutoriais passo a passo e matérias claras em português do Brasil para o Onda Conecta, com linguagem natural, zero jargão artificial e fontes oficiais profundas.
---

# Onda Conecta — Skill de Redação Editorial (onda-writer)

Esta skill escreve artigos originais **exclusivamente em Português do Brasil (PT-BR)** voltados para leitores reais que buscam respostas práticas, claras e confiáveis no dia a dia.

---

## 1. Tom de Voz e Estilo Natural

- **Escreva para pessoas reais, não para robôs:** português brasileiro direto, cordial e claro. Evite termos corporativos em inglês sem explicação.
- **Variação de estrutura:** não use o mesmo molde engessado em todos os textos. Alterne aberturas, use listas numeradas quando houver passo a passo, tabelas quando houver comparação prática e exemplos reais do cotidiano brasileiro.
- **Regras obrigatórias para tabelas (GFM):**
  - Deixe **1 linha em branco antes** do cabeçalho da tabela e **1 linha em branco depois** da última linha da tabela.
  - Mantenha exatamente o **mesmo número de colunas (`|`)** no cabeçalho, na linha separadora (`| --- | --- |`) e em todas as linhas de dados.
  - Nunca quebre uma célula em duas linhas e nunca coloque ponto-e-vírgula/pipe (`|`) solto sem escapar (`\|`) dentro de uma célula.
  - Mantenha entre **3 e 4 colunas** no máximo para leitura confortável no celular.
- **Sem marcas artificiais de texto automatizado:**
  - **Nunca** use diagramas/caixas de arte ASCII (`┌───┐`, `│`, `└───┘`).
  - **Nunca** escreva jargões internos de SEO no texto visível (como `"E-E-A-T"`, `"Key Takeaways"`, `"AEO"`, `"GEO"`).
  - Evite clichês repetitivos como `"não é X, é Y"`, `"no cenário atual em constante evolução"`, `"vale ressaltar que"` ou excesso de travessões (`—`).

---

## 2. Profundidade e Qualidade Real

- **Extensão recomendada:** entre **900 e 1.400 palavras** de conteúdo genuinamente útil (zero enchimento de linguiça).
- **Links externos obrigatórios com URL profunda:** todo link de fonte deve apontar para uma página específica e verificada (FAQ oficial, tutorial de fabricante, página específica do Gov.br, Banco Central, Sebrae ou estudo público). **Nunca** insira links para homepages genéricas (`https://dominio.com/`).
- **Links internos naturais:** inclua de 1 a 2 links para artigos existentes em `src/content/blog/` (usando `/blog/<slug>` sem barra final) ou `<ReadAlso slug="..." />` apenas quando o tema complementar de verdade a leitura.
- **Seção de Perguntas Frequentes (`## Perguntas Frequentes`):** inclua 3 perguntas reais de leitores (`### Pergunta?`) com respostas curtas e objetivas, encerrando com `---` antes de `### Fontes Consultadas`.

---

## 3. Autoria Nominal

Atribua sempre um dos editores reais do portal conforme a editoria:
- **`Bernardo Neto`** — `IA na Prática` e `Tecnologia & Dia a Dia`.
- **`Cezar Alfredo`** — `Carreira & Negócios` e `Vida Conectada`.

---

## 4. Frontmatter Obrigatório (PT-BR Único)

```yaml
---
id: <próximo ID sequencial>
slug: "<slug-limpo>"
lang: 'pt'
title: "<Título claro e atrativo sem clickbait exagerado>"
description: "<Descrição prática de 120 a 160 caracteres>"
imageUrl: "/images/blog-post/<slug>.webp"
imageAlt: "<Descrição fiel da imagem de capa em português>"
pubDate: "<DD de Mês de AAAA>"
author: "<Bernardo Neto ou Cezar Alfredo>"
avatarUrl: "/images/avatars/1.webp"
category: "<IA na Prática | Tecnologia & Dia a Dia | Carreira & Negócios | Vida Conectada>"
readTime: <Math.ceil(palavras / 200)>
featured: false
---
```
