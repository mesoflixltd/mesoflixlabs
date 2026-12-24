import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Mail } from 'lucide-react'
import { CtaBand } from '@/components/site/cta-band'
import { FaqList } from '@/components/site/faq-list'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { FAQ_GROUPS } from '@/lib/faqs'
import { CONTAINER, SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Answers about MesoflixLabs Studio, domains, SEO audits, AI drafts, ads, the wallet, billing, security and data isolation.',
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z]+/g, '-')
}

export default function FaqPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Questions, <span className="text-ember">answered properly.</span>
          </>
        }
        description="Everything about Studio, SEO, Ads, billing and security — grouped so you can find your answer without scrolling through a novel."
        actions={
          <a
            href={`mailto:${SITE.email}`}
            className="clay-soft inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.88rem] font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
          >
            <Mail className="size-4 text-brand-ink" />
            {SITE.email}
          </a>
        }
      />

      <section className="relative pb-4">
        <div className={CONTAINER}>
          <nav aria-label="FAQ topics" className="clay-soft rounded-[1.75rem] p-3">
            <ul className="flex flex-wrap gap-1.5">
              {FAQ_GROUPS.map((group) => (
                <li key={group.title}>
                  <a
                    href={`#${slugify(group.title)}`}
                    className="clay-chip inline-flex rounded-full px-3.5 py-2 text-[0.8rem] font-medium text-foreground/85 transition-colors hover:text-foreground"
                  >
                    {group.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="relative">
        {FAQ_GROUPS.map((group, index) => {
          const id = slugify(group.title)
          return (
            <section
              key={group.title}
              id={id}
              aria-labelledby={`${id}-title`}
              className="scroll-mt-28 py-9 sm:py-12"
            >
              <div className={CONTAINER}>
                <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr] lg:gap-14">
                  <Reveal>
                    <div className="lg:sticky lg:top-28">
                      <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                        FAQ topic {String(index + 1).padStart(2, '0')}
                      </p>
                      <h2
                        id={`${id}-title`}
                        className="font-display mt-3 text-[1.8rem] leading-[1] font-semibold tracking-[-0.035em] text-balance sm:text-[2.2rem]"
                      >
                        {group.title}
                      </h2>
                      <p className="mt-3 max-w-xs text-[0.9rem] leading-relaxed text-muted-foreground">
                        {group.intro}
                      </p>
                    </div>
                  </Reveal>

                  <Reveal delay={80}>
                    <FaqList items={group.items} />
                  </Reveal>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <section className="relative py-8 sm:py-12">
        <div className={CONTAINER}>
          <Reveal className="clay flex flex-col items-start gap-5 rounded-[2.2rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.025em]">
                Still have a question?
              </h2>
              <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-muted-foreground">
                Send it to us directly. Real answers from the people building the product,
                usually within one business day.
              </p>
            </div>
            <Link
              href="/contact"
              className="clay-cta group inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-[0.88rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5"
            >
              Contact us
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </PageShell>
  )
}
