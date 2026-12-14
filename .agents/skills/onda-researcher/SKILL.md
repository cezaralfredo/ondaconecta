---
name: onda-researcher
description: Faz curadoria de pautas práticas e de alto alcance em português do Brasil para as 4 editorias do Onda Conecta, combinando radar de notícias quentes (Google Discover/Search) com fontes primárias oficiais verificadas (URLs profundas).
---

# Onda Conecta — Skill de Pesquisa e Curadoria (onda-researcher)

Esta skill identifica pautas de **grande alcance real e alta utilidade prática no Brasil** para o portal **Onda Conecta**, operando exclusivamente em **Português do Brasil (PT-BR)**.

---

## 1. As 4 Editorias Oficiais (Escopo Único)

Toda pauta deve se encaixar estritamente em uma destas 4 categorias:

1. **`IA na Prática`** — Ferramentas gratuitas de IA, lançamentos de recursos úteis, tutoriais passo a passo para trabalho e estudos, comparativos diretos e privacidade de dados.
2. **`Tecnologia & Dia a Dia`** — Celulares (Android/iPhone/Samsung), WhatsApp, Pix, alertas de golpes digitais do momento, conta Gov.br, apps populares e mobilidade.
3. **`Carreira & Negócios`** — Rotina de trabalho, emprego/LinkedIn, MEI, pequenos negócios, direitos do consumidor e organização financeira cotidiana (sem recomendações de investimento).
4. **`Vida Conectada`** — Viagens inteligentes, regras de bagagem e passaporte/vistos, streaming e assinaturas, consumo consciente e hábitos digitais cotidianos.

### Temas Proibidos (Guardrail Editorial)
- **Não pautar** medicina clínica, diagnósticos, suplementação, medicamentos, estética invasiva ou skincare dermatológico.
- **Não pautar** recomendações de ações, FIIs, dividendos, criptoativos, planejamento sucessório complexo ou consultoria tributária avançada.
- **Não pautar** relatórios hiper-acadêmicos ou jargão institucional B2B distante do leitor comum (ex.: M&A de fundos, debêntures, CBAM, FIDCs).

---

## 2. Estratégia de 2 Camadas (Radar de Boom → Guia Prático Oficial)

Para capturar picos reais de audiência no **Google Search** e **Google Discover** sem jamais cair em conteúdo replicado:

- **Camada 1 — Radar de Boom e Grande Alcance (para descobrir o tema):** identifica o que está explodindo em buscas hoje no Brasil ou prestes a chegar ao país.
- **Camada 2 — Verificação em Fonte Primária Oficial (para comprovar e linkar):** valida cada regra, data, limite ou passo a passo diretamente na fonte oficial com **URL profunda verificada (HTTP 200)**.
- **Regra de Ouro ("Notícia Quente → Guia Prático"):** **nunca** apenas reescrever uma notícia de outro portal. Sempre transformar o assunto em serviço real para o leitor: *"Como ativar"*, *"O que muda na prática"*, *"Como se proteger"*, *"Quem tem direito"*, com passo a passo, tabela comparativa ou checklist.

### Radar Geral (Picos de Busca no Brasil)
- **Google Trends Brasil (Em alta agora):** `trends.google.com.br/trending?geo=BR`
- **Google Notícias Brasil** (abas Tecnologia, Negócios e Brasil)
- **Agência Brasil (EBC)** (`agenciabrasil.ebc.com.br`) — serviço público, leis, bancos, consumo e direitos sem paywall.

### Mapa de Fontes por Editoria

#### `IA na Prática`
- **Radar de Boom:** OpenAI Blog, Google *The Keyword* (Gemini/NotebookLM), Anthropic News, Microsoft Copilot Blog, *The Verge (AI)*, *TechCrunch (AI)*, *9to5Google*, *Product Hunt*, *Tecnoblog*, *Canaltech*.
- **Fontes Primárias Oficiais (URL profunda):** Centrais de ajuda oficiais (Google Help / Gemini / NotebookLM, OpenAI Help Center, Anthropic Support, Microsoft Support), **ANPD** (`gov.br/anpd`), **CGI.br / NIC.br**, **CETIC.br**.

#### `Tecnologia & Dia a Dia`
- **Radar de Boom:** ***WABetaInfo*** (novidades do WhatsApp antes de todo mundo), *9to5Google* (Android), *9to5Mac* (iPhone), *SamMobile* (Samsung), *TudoCelular*, *TecMundo*, *Olhar Digital*, *G1 Tecnologia*, *Reclame Aqui Notícias* (golpes virais).
- **Fontes Primárias Oficiais (URL profunda):** **WhatsApp FAQ** (`faq.whatsapp.com`), **Banco Central do Brasil** (páginas específicas de Pix, MED, Registrato), **CERT.br** (`cartilha.cert.br`), **Celular Seguro / MJSP** (`celularseguro.mj.gov.br`), **Anatel**, **Gov.br**, Suporte oficial Google/Apple.

#### `Carreira & Negócios`
- **Radar de Boom:** *G1 Economia / Trabalho e Carreira*, *UOL Economia*, *Agência Brasil (Economia)*, *Pequenas Empresas & Grandes Negócios (PEGN)*, *Agência Sebrae de Notícias*, *Procon-SP*, *Serasa Ensina*.
- **Fontes Primárias Oficiais (URL profunda):** **Portal do Empreendedor (Gov.br)**, **Emissor Nacional de NFS-e** (`nfse.gov.br`), **Receita Federal**, **Sebrae**, **Consumidor.gov.br**, **Senacon / MJSP**, **Idec**, **IBGE (PNAD)**, **Ministério do Trabalho e Emprego**.

#### `Vida Conectada`
- **Radar de Boom:** ***Melhores Destinos***, *Passageiro de Primeira* (bagagens, vistos, passaporte, voos), *Tecnoblog (Streaming)*, *Omelete*, *G1 Pop & Arte / Turismo / Educação*, *BBC News Brasil*, *Nexo Jornal*.
- **Fontes Primárias Oficiais (URL profunda):** **ANAC** (Resolução nº 400 e direitos do passageiro), **Portal Consular (Itamaraty)**, **União Europeia (ETIAS/EES — `travel-europe.europa.eu`)**, **Ministério do Turismo**, **IBGE**, **CETIC.br**, **CNDL/SPC Brasil**.

---

## 3. Critério de Aprovação da Pauta (Checklist)

Antes de entregar o briefing, valide 4 pontos obrigatórios:
1. **Tipo da rodada:** respeita o mix semanal de **3 artigos/semana** (**2 Onda Quente com Serviço Prático** + **1 Guia Perene / Evergreen**).
2. **Demanda real no Brasil:** um brasileiro comum pesquisaria isso no Google ou clicaria no Discover hoje/esta semana?
3. **Zero duplicidade:** consultar 100% de `scripts/published-history.json` e bloquear qualquer sobreposição temática.
4. **Pelo menos 2 URLs profundas verificadas (HTTP 200):** **proibido** usar homepages genéricas (ex.: `https://www.bcb.gov.br` ou `https://www.gov.br`); sempre coletar a página específica da regra, FAQ, comunicado ou tutorial oficial.

---

## 4. Formato de Saída (Briefing JSON)

```json
{
  "tipo_pauta": "Onda Quente (Serviço Prático) | Guia Perene (Evergreen)",
  "titulo_sugerido": "Título claro, direto e com alto apelo de busca em PT-BR",
  "slug": "slug-amigavel-sem-acentos-em-pt-br",
  "categoria": "IA na Prática | Tecnologia & Dia a Dia | Carreira & Negócios | Vida Conectada",
  "radar_origem": "Onde o tema foi identificado (ex.: WABetaInfo / Google Trends BR / Agência Brasil)",
  "duvida_principal_do_leitor": "Qual problema concreto este artigo resolve",
  "angulo_pratico_exclusivo": "Passo a passo, tabela comparativa ou checklist que diferencia o guia de uma notícia comum",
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
