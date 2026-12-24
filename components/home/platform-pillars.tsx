import { ArrowRight } from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'

const CHAIN = ['Organization', 'Website', 'Page', 'Published version']

const PILLARS = [
  {
    icon: 'wallet',
    title: 'A ledger, not a balance',
    body: 'Deposits, fees, campaign spending and refunds each create an immutable wallet entry, so reconciliation is arithmetic instead of guesswork.',
  },
  {
    icon: 'lock',
    title: 'Isolation on the server',
    body: 'Roles — owner, administrator, editor, analyst — are enforced on every request. A client-supplied organization ID is never trusted.',
  },
  {
    icon: 'settings',
    title: 'Jobs that survive failure',
    body: 'Crawls, audits and banner renders move through a queue with retries, idempotency keys and dead-letter handling.',
  },
  {
    icon: 'shield',
    title: 'Providers you can replace',
    body: 'Payments, search data, ad networks and domain APIs sit behind adapters. Swap a provider without rebuilding the core.',
  },
  {
    icon: 'mobile',
    title: 'Mobile-first, everywhere',
    body: 'Dashboard, editor and every published template are designed for the phone in your hand before the monitor on your desk.',
  },
  {
    icon: 'clock',
    title: 'Nothing gets lost',
    body: 'Website configurations are versioned and backed up. Roll back a publish, recover a page, and keep your assets if a plan lapses.',
  },
]

export function PlatformPillars() {
  return (
    <section className="relative py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="Under the hood"
          tone="teal"
          title="Built like infrastructure. Feels like a studio."
          description="Shared rendering, isolated data, durable jobs and replaceable providers — the unglamorous parts that let you run a real business on one platform."
        />

        <div className="mt-9 grid gap-4 md:grid-cols-3">
          <Reveal className="md:col-span-2">
            <article className="clay flex h-full flex-col justify-between gap-6 rounded-[1.9rem] p-6 sm:p-7">
              <div>
                <ClayIcon name="computer" />
                <h3 className="font-display mt-5 text-[1.55rem] leading-tight font-semibold tracking-[-0.03em] text-balance">
                  Every website is a configuration, not a snowflake.
                </h3>
                <p className="mt-3 max-w-xl text-[0.9rem] leading-relaxed text-muted-foreground">
                  One rendering engine serves every tenant. A request resolves the
                  hostname, finds the website, loads its published configuration and
                  renders the right template version — fast, cached and crawlable.
                </p>
              </div>

              <ol className="flex flex-wrap items-center gap-2">
                {CHAIN.map((item, index) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="clay-well rounded-full px-3 py-1.5 text-[0.72rem] text-foreground/85">
                      {item}
                    </span>
                    {index < CHAIN.length - 1 && (
                      <ArrowRight className="size-3.5 text-brand-ink" aria-hidden />
                    )}
                  </li>
                ))}
              </ol>
            </article>
          </Reveal>

          <Reveal delay={90}>
            <article className="clay flex h-full flex-col gap-4 rounded-[1.9rem] p-6 sm:p-7">
              <ClayIcon name="zoom" />
              <h3 className="font-display text-[1.3rem] leading-tight font-semibold tracking-[-0.025em]">
                Rendered for search engines first
              </h3>
              <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                Server-rendered pages with unique metadata, canonical URLs, XML sitemaps,
                structured data and honest HTTP status codes.
              </p>
            </article>
          </Reveal>

          {PILLARS.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 70}>
              <article className="clay-soft flex h-full flex-col gap-4 rounded-[1.9rem] p-6">
                <ClayIcon name={pillar.icon} />
                <h3 className="font-display text-[1.24rem] leading-tight font-semibold tracking-[-0.025em]">
                  {pillar.title}
                </h3>
                <p className="text-[0.87rem] leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
