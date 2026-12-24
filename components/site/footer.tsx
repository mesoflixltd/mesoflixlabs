import Link from 'next/link'
import { Logo } from '@/components/site/logo'
import { CONTAINER, FOOTER_GROUPS, SITE } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="relative pt-8 pb-8">
      <div className={CONTAINER}>
        <div className="clay-soft relative overflow-hidden rounded-[2.2rem] px-6 py-9 sm:px-9">
          <div className="grid gap-10 md:grid-cols-[1.35fr_1fr_0.9fr_0.85fr]">
            <div>
              <Logo />
              <p className="mt-4 max-w-[17rem] text-[0.86rem] leading-relaxed text-muted-foreground">
                The studio, the SEO engine and the ad desk for digital entrepreneurs —
                on one subscription.
              </p>
              <p className="clay-chip mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.72rem] text-foreground/80">
                <span className="pulse-dot size-1.5 rounded-full bg-primary" />
                Founding seats open
              </p>
            </div>

            {FOOTER_GROUPS.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <h3 className="text-[0.64rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                  {group.title}
                </h3>
                <ul className="mt-4 grid gap-2.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-[0.86rem] text-foreground/80 transition-colors hover:text-brand-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.76rem] text-muted-foreground">
              © 2026 MesoflixLabs. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.76rem] text-muted-foreground">
              <a
                href={`mailto:${SITE.email}`}
                className="transition-colors hover:text-brand-ink"
              >
                {SITE.email}
              </a>
              <span>{SITE.location}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
