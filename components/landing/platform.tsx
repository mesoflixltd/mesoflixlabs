import {
  ArrowRight,
  Cpu,
  Layers,
  Lock,
  Plug,
  RotateCcw,
  ScrollText,
  Smartphone,
} from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'

const STEPS = [
  {
    title: 'Pick a template',
    body: 'Choose from the studio library and shape it section by section.',
  },
  {
    title: 'Publish to your address',
    body: 'Go live on a MesoflixLabs subdomain or connect a domain you own.',
  },
  {
    title: 'Optimise what you have',
    body: 'Crawl your site, fix what matters, track keywords and approve AI suggestions.',
  },
  {
    title: 'Promote and measure',
    body: 'Launch campaigns from your wallet and follow spend, clicks and enquiries.',
  },
]

const CHAIN = ['Organization', 'Website', 'Page', 'Published version']

const PILLARS = [
  {
    icon: ScrollText,
    title: 'A ledger, not a balance',
    body: 'Deposits, fees, campaign spending and refunds each create an immutable wallet entry, so reconciliation is arithmetic instead of guesswork.',
  },
  {
    icon: Lock,
    title: 'Isolation on the server',
    body: 'Roles — owner, administrator, editor, analyst — are enforced on every request. A client-supplied organization ID is never trusted.',
  },
  {
    icon: Cpu,
    title: 'Jobs that survive failure',
    body: 'Crawls, audits and banner renders move through a queue with retries, idempotency keys and dead-letter handling.',
  },
  {
    icon: Plug,
    title: 'Providers you can replace',
    body: 'Payments, search data, ad networks and domain APIs sit behind adapters. Swap a provider without rebuilding the core.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-first, everywhere',
    body: 'Dashboard, editor and every published template are designed for the phone in your hand before the monitor on your desk.',
  },
  {
    icon: RotateCcw,
    title: 'Nothing gets lost',
    body: 'Website configurations are versioned and backed up. Roll back a publish, recover a page, keep your assets if a plan lapses.',
  },
]

export function Platform() {
  return (
    <section id="platform" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* flow */}
        <Reveal>
          <div className="glass grain relative overflow-hidden rounded-[2rem] p-5 sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.64rem] font-medium tracking-[0.24em] text-mint uppercase">
                  The loop
                </p>
                <h2 className="font-display mt-3 max-w-lg text-[1.9rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]">
                  From blank page to live business in one afternoon.
                </h2>
              </div>
              <p className="max-w-xs text-[0.86rem] leading-relaxed text-muted-foreground">
                The same workspace carries your site, your search work and your ad
                spend — no exports, no handoffs.
              </p>
            </div>

            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {STEPS.map((step, index) => (
                <li key={step.title} className="relative">
                  <div className="flex items-center gap-3">
                    <span className="clay-chip grid size-8 shrink-0 place-items-center rounded-xl text-[0.68rem] font-semibold text-mint">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {index < STEPS.length - 1 && (
                      <span
                        aria-hidden
                        className="hidden h-px flex-1 bg-gradient-to-r from-white/20 to-transparent lg:block"
                      />
                    )}
                  </div>
                  <h3 className="font-display mt-3.5 text-[1.02rem] leading-snug font-semibold tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        {/* bento */}
        <div className="mt-16 sm:mt-24">
          <Reveal className="max-w-2xl">
            <p className="text-[0.64rem] font-medium tracking-[0.24em] text-amber uppercase">
              Under the hood
            </p>
            <h2 className="font-display mt-4 text-[2.1rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[3.1rem]">
              Built like infrastructure. Feels like a studio.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground text-pretty">
              Shared rendering, isolated data, durable jobs and replaceable providers —
              the unglamorous parts that let you run a real business on one platform.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <article className="glass grain flex h-full flex-col justify-between gap-6 rounded-[1.9rem] p-6 sm:p-7">
                <div>
                  <span className="clay-chip grid size-10 place-items-center rounded-2xl text-mint">
                    <Layers className="size-4.5" />
                  </span>
                  <h3 className="font-display mt-5 text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">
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
                      <span className="glass-mid rounded-full px-3 py-1.5 text-[0.72rem] text-foreground/85">
                        {item}
                      </span>
                      {index < CHAIN.length - 1 && (
                        <ArrowRight className="size-3.5 text-mint/70" aria-hidden />
                      )}
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="glass flex h-full flex-col gap-4 rounded-[1.9rem] p-6 sm:p-7">
                <span className="clay-chip grid size-10 place-items-center rounded-2xl text-amber">
                  <Cpu className="size-4.5" />
                </span>
                <h3 className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.025em]">
                  Rendered for search engines first
                </h3>
                <p className="text-[0.87rem] leading-relaxed text-muted-foreground">
                  Server-rendered pages with unique metadata, canonical URLs, XML
                  sitemaps, structured data and honest HTTP status codes.
                </p>
              </article>
            </Reveal>

            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon
              return (
                <Reveal key={pillar.title} delay={index * 70}>
                  <article className="glass flex h-full flex-col gap-4 rounded-[1.9rem] p-6 sm:p-7">
                    <span className="clay-chip grid size-10 place-items-center rounded-2xl text-mint">
                      <Icon className="size-4.5" />
                    </span>
                    <h3 className="font-display text-[1.25rem] leading-tight font-semibold tracking-[-0.025em]">
                      {pillar.title}
                    </h3>
                    <p className="text-[0.87rem] leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                  </article>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
