// Site Configuration
// Centralized configuration for site metadata, SEO, and branding

export const SITE_TITLE = 'Onda Conecta | IA na Prática, Tecnologia, Carreira e Vida Conectada'
export const SITE_DESCRIPTION =
  'Guias práticos, tutoriais e notícias diretas ao ponto sobre inteligência artificial, tecnologia no dia a dia, carreira, pequenos negócios e vida conectada no Brasil.'

export const GITHUB_URL = 'https://github.com/cezaralfredo/ondaconecta'
export const SITE_URL = 'https://ondaconecta.com.br'

export const SITE_METADATA = {
  title: {
    default: 'Onda Conecta | IA na Prática, Tecnologia, Carreira e Vida Conectada'
  },
  description:
    'Guias práticos, tutoriais e notícias diretas ao ponto sobre inteligência artificial, tecnologia no dia a dia, carreira, pequenos negócios e vida conectada no Brasil.',
  keywords: [
    'inteligência artificial na prática',
    'tecnologia no dia a dia',
    'segurança digital',
    'carreira e negócios',
    'produtividade',
    'vida conectada',
    'guias práticos',
    'onda conecta'
  ],
  authors: [{ name: 'Redação Onda Conecta', url: SITE_URL }],
  creator: 'Onda Conecta',
  publisher: 'Onda Conecta',
  robots: {
    index: true,
    follow: true
  },
  language: 'pt-BR',
  locale: 'pt_BR',
  icons: {
    icon: [
      { url: '/favicon/favicon.webp', sizes: '512x512', type: 'image/webp' },
      { url: '/favicon/favicon.ico', sizes: '48x48' },
      { url: '/favicon/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { url: '/favicon/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' }
    ],
    apple: [{ url: '/favicon/apple-touch-icon.png', sizes: '180x180' }],
    shortcut: [{ url: '/favicon/favicon.ico' }]
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Onda Conecta',
    title: 'Onda Conecta | IA na Prática, Tecnologia, Carreira e Vida Conectada',
    description:
      'Guias práticos, tutoriais e matérias claras sobre inteligência artificial, tecnologia, carreira, negócios e comportamento digital no Brasil.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Onda Conecta - IA na Prática, Tecnologia, Carreira e Vida Conectada',
        type: 'image/png'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@ondaconecta',
    creator: '@ondaconecta',
    title: 'Onda Conecta | IA na Prática, Tecnologia, Carreira e Vida Conectada',
    description:
      'Guias práticos, tutoriais e matérias claras sobre inteligência artificial, tecnologia, carreira, negócios e comportamento digital no Brasil.',
    images: ['/images/og-image.png']
  },
  verification: {
    google: '', // Verificado via DNS TXT
    yandex: '',
    bing: '',
    pinterest: 'bd54178a186a40896b54b626589fc5bc'
  },
  // Configuração Google AdSense Oficial
  adsense: {
    clientId: process.env.PUBLIC_ADSENSE_CLIENT_ID || 'ca-pub-4965740102250985'
  }
}

// Configuração oficial do Pinterest (Tag + Conversions API)
export const PINTEREST_CONFIG = {
  tagId: '2614098012141',
  adAccountId: '549770820233',
  domainVerification: 'bd54178a186a40896b54b626589fc5bc',
  capiEndpoint: '/api/pinterest-capi.php'
}

// Configuração oficial do OneSignal Web Push
export const ONESIGNAL_CONFIG = {
  appId: process.env.PUBLIC_ONESIGNAL_APP_ID || '5c88c7df-4148-4612-914a-aa98419e2e28'
}

// Configuração oficial do Protocolo IndexNow (Bing, Yandex, Seznam)
export const INDEXNOW_CONFIG = {
  host: 'ondaconecta.com.br',
  key: '1a0c66547d41c2a29b2e9149c1e4a5f1',
  keyLocation: 'https://ondaconecta.com.br/1a0c66547d41c2a29b2e9149c1e4a5f1.txt'
}

// Redes sociais e canais oficiais
export const SOCIAL_LINKS = {
  github: GITHUB_URL,
  twitter: 'https://twitter.com/ondaconecta',
  instagram: 'https://instagram.com/ondaconecta',
  linkedin: 'https://linkedin.com/company/ondaconecta',
  telegram: 'https://t.me/ondaconecta',
  pinterest: 'https://br.pinterest.com/ondaconecta/'
}

// Configuração oficial do Canal e Bot do Telegram
export const TELEGRAM_CONFIG = {
  channelUrl: 'https://t.me/ondaconecta',
  channelUsername: '@ondaconecta',
  botToken: process.env.TELEGRAM_BOT_TOKEN || '',
  chatId: process.env.TELEGRAM_CHAT_ID || '@ondaconecta'
}

// Estrutura da organização para Rich Snippets do Google (Schema.org)
export const COMPANY_INFO = {
  name: 'Onda Conecta',
  legalName: 'Onda Conecta Notícias & Mídia',
  url: SITE_URL,
  logo: `/images/site-logo.png`,
  foundingDate: '2025',
  address: {
    streetAddress: 'Rua Firmo Ananias Cardoso, 622',
    addressLocality: 'Sapiranga, Fortaleza',
    addressRegion: 'CE',
    postalCode: '60833-432',
    addressCountry: 'BR'
  },
  contactPoint: {
    telephone: '+55-85-99627-7707',
    contactType: 'editorial',
    email: 'contato@ondaconecta.com.br'
  },
  sameAs: Object.values(SOCIAL_LINKS)
}

// Categorias oficiais padronizadas do portal Onda Conecta (4 editorias práticas em PT-BR)
export const PROJECT_CATEGORIES = [
  'IA na Prática',
  'Tecnologia & Dia a Dia',
  'Carreira & Negócios',
  'Vida Conectada'
] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

const CATEGORY_ALIAS_MAP: Record<string, ProjectCategory> = {
  'IA na Prática': 'IA na Prática',
  'Inovação & IA': 'IA na Prática',
  'Innovation & AI': 'IA na Prática',
  'Innovación e IA': 'IA na Prática',
  'Tecnologia & Dia a Dia': 'Tecnologia & Dia a Dia',
  'Tecnologia': 'Tecnologia & Dia a Dia',
  'Sustentabilidade': 'Tecnologia & Dia a Dia',
  'Carreira & Negócios': 'Carreira & Negócios',
  'Mercado & Negócios': 'Carreira & Negócios',
  'Market & Business': 'Carreira & Negócios',
  'Finanças Pessoais': 'Carreira & Negócios',
  'Vida Conectada': 'Vida Conectada',
  'Estilo de Vida & Viagens': 'Vida Conectada',
  'Comportamento': 'Vida Conectada',
  'Tendências': 'Vida Conectada'
}

export const CATEGORY_LABELS: Record<'pt', Record<ProjectCategory, string>> = {
  pt: {
    'IA na Prática': 'IA na Prática',
    'Tecnologia & Dia a Dia': 'Tecnologia & Dia a Dia',
    'Carreira & Negócios': 'Carreira & Negócios',
    'Vida Conectada': 'Vida Conectada'
  }
}

export function normalizeCategory(rawCategory: string | undefined): ProjectCategory {
  if (!rawCategory) return 'Tecnologia & Dia a Dia'
  const trimmed = rawCategory.trim()
  return CATEGORY_ALIAS_MAP[trimmed] || 'Tecnologia & Dia a Dia'
}

export function getCategoryLabel(rawCategory: string | undefined, _lang: string = 'pt'): string {
  const canonical = normalizeCategory(rawCategory)
  return CATEGORY_LABELS.pt[canonical] || canonical
}


