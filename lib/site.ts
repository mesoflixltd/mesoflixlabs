export const SITE = {
  name: 'MesoflixLabs',
  url: 'https://mesoflixlabs.com',
  email: 'hello@mesoflixlabs.com',
  location: 'Nairobi, Kenya',
  tagline: 'Build. Rank. Promote.',
} as const

export const CONTAINER = 'mx-auto w-full max-w-6xl px-4 sm:px-6'

export const NAV_LINKS = [
  { href: '/studio', label: 'Studio', summary: 'Your website, without the agency' },
  { href: '/seo', label: 'SEO', summary: 'Crawl, fix and track your search visibility' },
  { href: '/ads', label: 'Ads', summary: 'Campaigns, banners and a prepaid ad wallet' },
  { href: '/templates', label: 'Templates', summary: 'Start from a studio-grade template' },
  { href: '/pricing', label: 'Pricing', summary: 'One subscription, three engines' },
] as const

export const FOOTER_GROUPS = [
  {
    title: 'Platform',
    links: [
      { href: '/studio', label: 'Studio' },
      { href: '/seo', label: 'SEO' },
      { href: '/ads', label: 'Ads' },
      { href: '/templates', label: 'Templates' },
      { href: '/pricing', label: 'Pricing' },
      { href: '/integrations', label: 'Integrations' },
    ],
  },
  {
    title: 'Company',
    links: [
      { href: '/about', label: 'About' },
      { href: '/contact', label: 'Contact' },
      { href: '/faq', label: 'FAQ' },
      { href: '/early-access', label: 'Early access' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy policy' },
      { href: '/terms', label: 'Terms of service' },
    ],
  },
] as const
