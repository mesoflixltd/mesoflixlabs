export type Plan = {
  name: string
  tagline: string
  monthly: number
  annual: number
  highlighted?: boolean
  ctaLabel: string
  features: string[]
}

export const PLANS: Plan[] = [
  {
    name: 'Launch',
    tagline: 'For your first site and your first customers.',
    monthly: 1900,
    annual: 1520,
    ctaLabel: 'Start with Launch',
    features: [
      '1 website',
      'MesoflixLabs subdomain',
      'Structured Studio editor',
      'Weekly technical audits',
      '10 AI SEO drafts a month',
      '1 editor seat',
      'Email support',
    ],
  },
  {
    name: 'Growth',
    tagline: 'For the business that is already selling.',
    monthly: 4900,
    annual: 3920,
    highlighted: true,
    ctaLabel: 'Choose Growth',
    features: [
      '3 websites',
      'Custom domain with guided DNS and SSL',
      'Daily audits and keyword tracking',
      'Google Search Console connection',
      '100 AI SEO drafts a month',
      'Ads wallet and banner studio',
      '5 seats with roles',
      'Priority email support',
    ],
  },
  {
    name: 'Scale',
    tagline: 'For teams running several offers at once.',
    monthly: 12900,
    annual: 10320,
    ctaLabel: 'Scale with us',
    features: [
      '10 websites',
      'Everything in Growth',
      '500 AI SEO drafts a month',
      'Priority crawl queue',
      'Full role set: admin, editor, analyst',
      'Audit log access',
      'Priority support',
    ],
  },
]

export const COMPARE_GROUPS: {
  title: string
  rows: { label: string; values: [string, string, string] }[]
}[] = [
  {
    title: 'Studio',
    rows: [
      { label: 'Websites', values: ['1', '3', '10'] },
      { label: 'MesoflixLabs subdomain', values: ['Included', 'Included', 'Included'] },
      { label: 'Custom domain with SSL', values: ['—', 'Included', 'Included'] },
      { label: 'Structured section editor', values: ['Included', 'Included', 'Included'] },
      { label: 'Publishing history and rollback', values: ['Included', 'Included', 'Included'] },
      { label: 'Media library and logo', values: ['Included', 'Included', 'Included'] },
      { label: 'Website analytics', values: ['Basics', 'Standard', 'Standard'] },
    ],
  },
  {
    title: 'SEO',
    rows: [
      { label: 'Technical audits', values: ['Weekly', 'Daily', 'Daily · priority queue'] },
      { label: 'Keyword position tracking', values: ['—', 'Included', 'Included'] },
      { label: 'Google Search Console', values: ['—', 'Included', 'Included'] },
      { label: 'AI SEO drafts a month', values: ['10', '100', '500'] },
      { label: 'Core Web Vitals reports', values: ['—', 'Included', 'Included'] },
    ],
  },
  {
    title: 'Ads',
    rows: [
      { label: 'Ad wallet and immutable ledger', values: ['—', 'Included', 'Included'] },
      { label: 'Three-step campaign wizard', values: ['—', 'Included', 'Included'] },
      { label: 'Banner studio', values: ['—', 'Included', 'Included'] },
      { label: 'Compliance review before launch', values: ['—', 'Included', 'Included'] },
    ],
  },
  {
    title: 'Team & support',
    rows: [
      { label: 'Seats', values: ['1', '5', '15'] },
      { label: 'Roles', values: ['Owner', 'Admin, editor, analyst', 'Full role set'] },
      { label: 'Audit log access', values: ['—', '—', 'Included'] },
      { label: 'Support', values: ['Email', 'Priority email', 'Priority · onboarding'] },
    ],
  },
]
