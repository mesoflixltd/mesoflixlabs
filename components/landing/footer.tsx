import { Logo } from '@/components/landing/logo'

const COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Studio', href: '#studio' },
      { label: 'SEO', href: '#seo' },
      { label: 'Ads', href: '#ads' },
      { label: 'Templates', href: '#templates' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'How it works', href: '#platform' },
      { label: 'Under the hood', href: '#platform' },
      { label: 'Questions', href: '#faq' },
      { label: 'Early access', href: '#early-access' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative pt-10 pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass-low grain relative overflow-hidden rounded-[2rem] px-6 py-9 sm:px-9">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-xs text-[0.84rem] leading-relaxed text-muted-foreground">
                The studio, the SEO engine and the ad desk for digital entrepreneurs —
                on one subscription.
              </p>
              <p className="mt-5 text-[0.78rem] text-muted-foreground/70">
                Phase 0 · launching in 2026
              </p>
            </div>

            {COLUMNS.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="text-[0.64rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                  {column.title}
                </h3>
                <ul className="mt-4 grid gap-2.5">
                  {column.links.map((link) => (
                    <li key={`${column.title}-${link.label}`}>
                      <a
                        href={link.href}
                        className="text-[0.85rem] text-foreground/80 transition-colors hover:text-mint focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <div>
              <h3 className="text-[0.64rem] font-medium tracking-[0.2em] text-muted-foreground uppercase">
                Talk to us
              </h3>
              <ul className="mt-4 grid gap-2.5 text-[0.85rem]">
                <li>
                  <a
                    href="mailto:hello@mesoflixlabs.com"
                    className="text-foreground/80 transition-colors hover:text-mint focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
                  >
                    hello@mesoflixlabs.com
                  </a>
                </li>
                <li className="text-muted-foreground">Nairobi, Kenya</li>
                <li>
                  <a
                    href="#early-access"
                    className="text-mint transition-colors hover:text-mint-soft focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
                  >
                    Join the founding seats
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-3 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.75rem] text-muted-foreground">
              © 2026 MesoflixLabs. All rights reserved.
            </p>
            <p className="text-[0.75rem] text-muted-foreground/70">
              Built for digital entrepreneurs.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
