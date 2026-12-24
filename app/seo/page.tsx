import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { FaqList } from '@/components/site/faq-list'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { SeoAuditMock } from '@/components/visuals/engine-mocks'
import { FAQ_GROUPS } from '@/lib/faqs'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'SEO',
  description:
    'MesoflixLabs SEO: automated technical audits, Google Search Console data, keyword tracking and AI-assisted drafts you review and approve.',
}

const AUDIT_CHECKS = [
  'Full technical crawl of your pages',
  'Broken-link detection',
  'Missing metadata detection',
  'Duplicate title detection',
  'Heading structure analysis',
  'Sitemap inspection',
  'Performance audits',
  'Core Web Vitals reporting',
  'Keyword position tracking',
]

const CONSOLE_FEATURES = [
  'Connect a website property with Google OAuth',
  'Impressions, clicks, CTR and average position',
  'Available indexing information',
  'Sitemap submission where supported',
  'Search performance history, charted over time',
]

const AI_SKILLS = [
  { icon: 'pencil', title: 'SEO titles', body: 'Clear, specific titles written from your offer.' },
  { icon: 'notebook', title: 'Meta descriptions', body: 'Snippets that explain the page and earn the click.' },
  { icon: 'chat', title: 'FAQ suggestions', body: 'Real questions your customers are likely to ask.' },
  { icon: 'settings', title: 'Structured data', body: 'Schema-ready details for search engines to read.' },
  { icon: 'star', title: 'Content improvements', body: 'Concrete edits for pages that already exist.' },
  { icon: 'folder', title: 'Article outlines', body: 'A sensible structure before you write a word.' },
  { icon: 'zoom', title: 'Keyword ideas', body: 'Relevant terms tied to your business and offer.' },
  { icon: 'target', title: 'Content gaps', body: 'Topics your site should cover but does not yet.' },
]

const PIPELINE = [
  { title: 'Crawl', body: 'Every published page is fetched and analysed in the background.' },
  { title: 'Collect', body: 'Issues are grouped by type and attached to the exact page.' },
  { title: 'Prioritise', body: 'You get a ranked to-do list, not a wall of raw data.' },
  { title: 'Track', body: 'Keyword positions and Search Console data show what moved.' },
  { title: 'Improve', body: 'Approve AI drafts and re-crawl to confirm the fix.' },
]

const APPROVAL_FLOW = ['AI drafts', 'You review', 'You approve', 'Publish']

function SearchConsoleMock() {
  const area =
    'M0,56 L36,48 L72,52 L108,38 L144,42 L180,28 L216,30 L252,16 L288,10 L288,64 L0,64 Z'
  const line = 'M0,56 L36,48 L72,52 L108,38 L144,42 L180,28 L216,30 L252,16 L288,10'

  const metrics = [
    { label: 'Clicks', value: '1,284', delta: '+18%' },
    { label: 'Impressions', value: '42.6k', delta: '+34%' },
    { label: 'CTR', value: '3.0%', delta: '+0.4' },
    { label: 'Avg. position', value: '8.4', delta: '+1.2' },
  ]

  return (
    <div className="clay rounded-[2.2rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-[0.74rem] text-muted-foreground">
          <span className="size-2 rounded-full bg-primary" />
          Search Console <span className="text-foreground">· aurora-agency</span>
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-teal/18 px-2.5 py-1 text-[0.64rem] font-semibold text-teal-ink">
          <Check className="size-2.5" />
          Connected
        </span>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="clay-soft rounded-xl px-3 py-2.5">
            <dt className="text-[0.6rem] text-muted-foreground">{metric.label}</dt>
            <dd className="font-display mt-1 flex items-baseline gap-1.5 text-[1.05rem] leading-none font-semibold">
              {metric.value}
              <span className="text-[0.6rem] font-semibold text-teal-ink">{metric.delta}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="clay-soft mt-3 rounded-2xl p-3">
        <div className="flex items-center justify-between text-[0.64rem] text-muted-foreground">
          <span>Search performance · last 90 days</span>
          <span>History saved</span>
        </div>
        <svg
          viewBox="0 0 288 64"
          preserveAspectRatio="none"
          className="mt-2 h-20 w-full text-primary"
          aria-hidden
        >
          <path d={area} fill="currentColor" fillOpacity="0.14" />
          <path
            d={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {['Sitemap submitted', 'Indexing inspected', 'Synced 2h ago'].map((item) => (
          <span
            key={item}
            className="clay-chip rounded-full px-2.5 py-1 text-[0.66rem] text-foreground/80"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function SeoPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="MesoflixLabs SEO"
        tone="teal"
        title={
          <>
            Rank for what your customers{' '}
            <span className="text-ember">actually search.</span>
          </>
        }
        description="A technical crawler reads every page, checks what search engines care about, and hands you a prioritised list. Search Console data and keyword tracking show you what is working over time."
        actions={
          <>
            <Link href="/early-access" className={btnPrimary}>
              Claim early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/pricing" className={btnSecondary}>
              See plan quotas
            </Link>
          </>
        }
        art={{
          src: '/images/seo-3d.png',
          alt: 'Clay illustration of a magnifying glass over rising bar charts, an upward arrow and a target',
          width: 1152,
          height: 864,
        }}
      />

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-12">
            <Reveal>
              <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                Technical SEO engine
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.7rem]">
                A technical audit that reads like a to-do list.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                Crawls run in a dedicated processing environment and report back in plain
                language. Each finding names the page, explains the issue and tells you what
                to fix first.
              </p>

              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {AUDIT_CHECKS.map((check) => (
                  <li key={check} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                      <Check className="size-2.5" />
                    </span>
                    <span className="text-[0.86rem] leading-snug text-foreground/85">
                      {check}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[0.8rem] leading-relaxed text-muted-foreground">
                Crawls, audits and generation run as background jobs with retries and status
                tracking — they never slow down your site or your dashboard.
              </p>
            </Reveal>

            <Reveal delay={110}>
              <SeoAuditMock />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-9">
            <div className="grid items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-teal-ink uppercase">
                  Google Search Console
                </p>
                <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]">
                  Google&apos;s data, without the spreadsheet.
                </h2>
                <p className="mt-4 text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                  Connect your property once through Google OAuth. From then on the data you
                  actually check lives beside your audit results and keyword tracker.
                </p>

                <ul className="mt-6 grid gap-3">
                  {CONSOLE_FEATURES.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                        <Check className="size-2.5" />
                      </span>
                      <span className="text-[0.88rem] leading-relaxed text-foreground/85">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Reveal delay={110}>
                <SearchConsoleMock />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading
            align="center"
            eyebrow="AI SEO engine"
            tone="teal"
            title="Drafts in seconds. Approval stays with you."
            description="The AI engine writes from your own business information — your offer, your audience, your pages. It suggests; you decide."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AI_SKILLS.map((skill, index) => (
              <Reveal key={skill.title} delay={index * 60} className="h-full">
                <article className="clay-soft flex h-full flex-col gap-3.5 rounded-[1.7rem] p-5">
                  <ClayIcon
                    name={skill.icon}
                    className="size-11 rounded-[1rem]"
                    iconClassName="size-5"
                  />
                  <h3 className="font-display text-[1.05rem] leading-tight font-semibold tracking-[-0.02em]">
                    {skill.title}
                  </h3>
                  <p className="text-[0.83rem] leading-relaxed text-muted-foreground">
                    {skill.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <Reveal>
              <article className="clay flex h-full flex-col rounded-[2rem] p-6 sm:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="clay-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold text-foreground/85">
                    <Sparkles className="size-3.5 text-brand-ink" />
                    Approval required
                  </span>
                  <span className="text-[0.68rem] text-muted-foreground">Per-tenant quotas</span>
                </div>
                <h3 className="font-display mt-4 text-[1.4rem] leading-tight font-semibold tracking-[-0.025em]">
                  Nothing publishes itself.
                </h3>
                <p className="mt-2.5 text-[0.89rem] leading-relaxed text-muted-foreground">
                  Every generated title, description, FAQ or structured-data block is a
                  draft. It enters your review queue, and only an explicit approval sends
                  it to the page.
                </p>

                <ol className="mt-5 flex flex-wrap items-center gap-2">
                  {APPROVAL_FLOW.map((step, index) => (
                    <li key={step} className="flex items-center gap-2">
                      <span className="clay-well rounded-full px-3 py-1.5 text-[0.74rem] font-medium text-foreground/85">
                        {step}
                      </span>
                      {index < APPROVAL_FLOW.length - 1 && (
                        <span aria-hidden className="text-brand-ink">
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="clay-soft flex h-full flex-col rounded-[2rem] p-6 sm:p-7">
                <span className="clay-chip inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold text-foreground/85">
                  Provider-independent
                </span>
                <h3 className="font-display mt-4 text-[1.4rem] leading-tight font-semibold tracking-[-0.025em]">
                  One engine, swappable providers.
                </h3>
                <p className="mt-2.5 text-[0.89rem] leading-relaxed text-muted-foreground">
                  Generation sits behind an adapter layer. Cloudflare Workers AI is the
                  first provider; if a request fails, it retries or falls back without
                  changing how you work.
                </p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {['Retries', 'Response caching', 'Generation history', 'Usage limits'].map(
                    (item) => (
                      <li
                        key={item}
                        className="clay-chip rounded-full px-2.5 py-1 text-[0.7rem] text-foreground/80"
                      >
                        {item}
                      </li>
                    ),
                  )}
                </ul>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay-soft rounded-[2.3rem] p-6 sm:p-9">
            <SectionHeading
              eyebrow="How the work flows"
              title="From crawl to confirmed fix, in one loop."
            />
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {PIPELINE.map((step, index) => (
                <li key={step.title} className="relative">
                  <span className="clay-cta grid size-8 place-items-center rounded-xl text-[0.68rem] font-bold">
                    {index + 1}
                  </span>
                  <h3 className="font-display mt-3 text-[1.05rem] font-semibold tracking-[-0.015em]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="relative py-8 sm:py-12">
        <div className={CONTAINER}>
          <Reveal className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-10">
            <span
              aria-hidden
              className="pointer-events-none absolute -right-20 -bottom-24 size-72 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle at center, color-mix(in oklab, var(--teal) 28%, transparent), transparent 68%)',
              }}
            />
            <div className="relative max-w-3xl">
              <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-teal-ink uppercase">
                Our honest position
              </p>
              <p className="font-display mt-4 text-[1.8rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-[2.5rem]">
                We give you the engine and the evidence — never a promise of rankings.
              </p>
              <p className="mt-4 max-w-2xl text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                No platform can guarantee a position on Google, and you should be wary of
                any that does. What we can promise is a clear audit, real search data,
                tracked keywords and AI drafts you control — with no black-hat shortcuts
                and nothing published without your approval.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-8 sm:py-14">
        <div className={CONTAINER}>
          <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <SectionHeading
              eyebrow="SEO questions"
              tone="teal"
              title="What SEO can and cannot promise."
              description="Answers about audits, Search Console, AI drafts and how crawls are scheduled."
            />
            <Reveal delay={90}>
              <FaqList items={FAQ_GROUPS[2].items} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Find out what search engines <span className="text-ember">see on your site.</span>
          </>
        }
        body="Join early access and your first technical audit will be waiting in your workspace as soon as it opens."
      />
    </PageShell>
  )
}
