---
name: onda-researcher
description: Faz curadoria de pautas práticas e populares em português do Brasil para as 4 editorias do Onda Conecta, com verificação anti-duplicidade e coleta de fontes oficiais verificadas (URLs profundas).
---

# Onda Conecta — Skill de Pesquisa e Curadoria (onda-researcher)

Esta skill identifica pautas de **alta utilidade prática e interesse real de busca no Brasil** para o portal **Onda Conecta**, operando exclusivamente em **Português do Brasil (PT-BR)**.

---

## 1. As 4 Editorias Oficiais (Escopo Único)

Toda pauta deve se encaixar estritamente em uma destas 4 categorias:

1. **`IA na Prática`** — Ferramentas gratuitas de IA, tutoriais passo a passo para trabalho e estudos, automação acessível, produtividade com PDFs/planilhas/textos e cuidados práticos de privacidade.
2. **`Tecnologia & Dia a Dia`** — Celulares, aplicativos populares (WhatsApp, Gov.br, bancos digitais), Pix, segurança digital, prevenção contra golpes, dispositivos úteis e mobilidade urbana.
3. **`Carreira & Negócios`** — Rotina de trabalho, produtividade realista, MEI, freelancers, pequenos negócios, precificação, direitos do consumidor e organização financeira cotidiana (sem recomendações de investimento).
4. **`Vida Conectada`** — Viagens inteligentes, direitos do passageiro, consumo consciente, hábitos digitais mais saudáveis, cultura cotidiana e equilíbrio com telas.

### Temas Proibidos (Guardrail Editorial)
- **Não pautar** medicina clínica, diagnósticos, suplementação, medicamentos, estética invasiva ou skincare dermatológico.
- **Não pautar** recomendações de ações, FIIs, dividendos, criptoativos, planejamento sucessório complexo ou consultoria tributária avançada.
- **Não pautar** relatórios hiper-acadêmicos ou jargão institucional B2B distante do leitor comum (ex.: M&A de fundos, debêntures, CBAM, FIDCs).

---

## 2. Critério de Pauta (Utilidade > Hype)

Antes de aprovar qualquer pauta, valide 3 perguntas:
1. **Um brasileiro comum pesquisaria isso no Google esta semana?** (Priorize guias práticos, "como fazer", comparativos úteis, alertas contra golpes e mudanças que afetam o bolso ou a rotina.)
2. **Já existe algo parecido no histórico?** Consulte 100% de `scripts/published-history.json` e bloqueie qualquer sobreposição temática.
3. **Existem pelo menos 2 fontes oficiais com URL profunda verificada?**
   - **Proibido** citar homepages genéricas (ex.: `https://www.bcb.gov.br` ou `https://www.gov.br`).
   - **Obrigatório** coletar URLs específicas de páginas de ajuda, decretos, FAQs oficiais (Gov.br, Banco Central, ANAC, Sebrae, WhatsApp FAQ, Google Help, estudos públicos) que respondam **HTTP 200**.

---

## 3. Formato de Saída (Briefing JSON)

```json
{
  "titulo_sugerido": "Título claro, direto e com busca real em PT-BR",
  "slug": "slug-amigavel-sem-acentos-em-pt-br",
  "categoria": "IA na Prática | Tecnologia & Dia a Dia | Carreira & Negócios | Vida Conectada",
  "duvida_principal_do_leitor": "Qual problema concreto este artigo resolve",
  "fontes_verificadas": [
    {
      "nome": "Nome exato do documento ou página oficial",
      "url_profunda": "https://exemplo.gov.br/caminho/especifico/verificado"
    }
  ],
  "passos_ou_topicos_chave": [
    "Passo prático 1",
    "Passo prático 2",
    "Erro comum ou alerta de segurança"
  ]
}
```
