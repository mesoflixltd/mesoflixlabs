import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'
import { TEMPLATES } from '@/lib/templates'

const ROUTES: { path: string; priority: number }[] = [
  { path: '', priority: 1 },
  { path: '/studio', priority: 0.8 },
  { path: '/seo', priority: 0.8 },
  { path: '/ads', priority: 0.8 },
  { path: '/templates', priority: 0.8 },
  { path: '/pricing', priority: 0.8 },
  { path: '/integrations', priority: 0.6 },
  { path: '/about', priority: 0.5 },
  { path: '/contact', priority: 0.5 },
  { path: '/early-access', priority: 0.7 },
  { path: '/faq', priority: 0.5 },
  { path: '/privacy', priority: 0.2 },
  { path: '/terms', priority: 0.2 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return [
    ...ROUTES.map((route) => ({
      url: `${SITE.url}${route.path}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: route.priority,
    })),
    ...TEMPLATES.map((template) => ({
      url: `${SITE.url}/templates/${template.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}
