import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check, ShieldCheck } from 'lucide-react'
import { CtaBand } from '@/components/site/cta-band'
import { FaqList } from '@/components/site/faq-list'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { AdsWizardMock } from '@/components/visuals/engine-mocks'
import { FAQ_GROUPS } from '@/lib/faqs'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Ads',
  description:
    'MesoflixLabs Ads: build a campaign in three steps, render banners in every size, review compliance and track spend from a prepaid wallet with an immutable ledger.',
}

const WIZARD_STEPS = [
  {
    step: '01',
    title: 'Objective and offer',
    body: 'Say what you are promoting and the action you want. We turn it into a clear campaign brief.',
    points: ['Campaign goal', 'The offer being promoted', 'Landing page it should point to'],
  },
  {
    step: '02',
    title: 'Audience, country and budget',
    body: 'Choose who sees the ad, where they are and how much to spend. Your estimated net budget is calculated before payment.',
    points: ['Target audience', 'Target country', 'Daily and total budget'],
  },
  {
    step: '03',
    title: 'Landing page and creative review',
    body: 'Review every rendered banner, the destination page and the full fee breakdown. Nothing launches until you confirm.',
    points: ['Rendered creatives in 3 sizes', 'Charges and net ad budget', 'Final confirmation'],
  },
]

const BANNER_SIZES = [
  { size: '300 × 250', name: 'Medium rectangle', use: 'In-feed and sidebar placements' },
  { size: '300 × 600', name: 'Half page', use: 'Sticky side placements' },
  { size: '728 × 90', name: 'Leaderboard', use: 'Header and between-content placements' },
]

const LEDGER_ENTRIES = [
  { label: 'Wallet deposit', ref: 'Deposit · M-Pesa', amount: '+20,000', tone: 'teal' },
  { label: 'Payment fee', ref: 'Processor charge', amount: '−200', tone: 'muted' },
  { label: 'Platform fee', ref: 'Top-up fee', amount: '−400', tone: 'muted' },
  { label: 'Campaign allocation', ref: 'Top-up course · Kenya', amount: '−5,000', tone: 'brand' },
  { label: 'Campaign spend', ref: 'Daily spend · 3 days', amount: '−3,120', tone: 'brand' },
  { label: 'Refund', ref: 'Unused flight refund', amount: '+1,200', tone: 'teal' },
] as const

const LEDGER_TYPES = [
  'Deposits',
  'Payment fees',
  'Platform fees',
  'Campaign allocations',
  'Campaign spending',
  'Refunds',
  'Credits',
  'Reconciliation',
]

const COMPLIANCE_CHECKS = [
  'Advertised product',
  'Destination website',
  'Creative content',
  'Financial claims',
  'Target country',
  'Advertising network restrictions',
]

const PROVIDER_OPERATIONS = [
  'Campaign creation',
  'Campaign editing',
  'Campaign pausing',
  'Campaign resumption',
  'Creative uploads',
  'Balance retrieval',
  'Impression, click and spend reporting',
  'Unused balance reconciliation',
]

export default function AdsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="MesoflixLabs Ads"
        title={
          <>
            Traffic is only the start.{' '}
            <span className="text-ember">Promote it properly.</span>
          </>
        }
        description="Build a campaign in three steps, let the banner studio render every size you need, and launch against a budget you can see up front — reviewed for compliance before anything goes live."
        actions={
          <>
            <Link href="/early-access" className={btnPrimary}>
              Claim early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/pricing" className={btnSecondary}>
              See which plans include Ads
            </Link>
          </>
        }
        art={{
          src: '/images/ads-3d.png',
          alt: 'Clay illustration of a megaphone surrounded by ad creatives and a target',
          width: 1152,
          height: 864,
        }}
      />

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Campaign wizard"
            title="A campaign in three clear stages."
            description="No ad-manager maze. Each stage asks for the minimum, explains the trade-offs and shows the cost before you commit."
          />

          <div className="mt-9 grid gap-4 lg:grid-cols-3">
            {WIZARD_STEPS.map((item, index) => (
              <Reveal key={item.step} delay={index * 90} className="h-full">
                <article className="clay flex h-full flex-col rounded-[2rem] p-6">
                  <div className="flex items-center justify-between">
                    <span className="clay-cta grid size-10 place-items-center rounded-2xl text-[0.8rem] font-bold">
                      {item.step}
                    </span>
                    <span className="text-[0.66rem] font-medium text-muted-foreground">
                      Stage {index + 1} of 3
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-[1.32rem] leading-tight font-semibold tracking-[-0.025em]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.89rem] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                  <ul className="mt-auto grid gap-2 pt-5">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[0.84rem] text-foreground/85"
                      >
                        <span className="mt-0.5 grid size-[1.05rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                          <Check className="size-2.5" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <Reveal>
              <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                Banner studio
              </p>
              <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.7rem]">
                Three sizes. Rendered from your brand.
              </h2>
              <p className="mt-4 text-[0.96rem] leading-relaxed text-muted-foreground text-pretty">
                Give the banner studio your brand colours, logo, headline, description and
                call to action. Each creative is rendered from a configurable template — so
                every size stays on-brand and legible.
              </p>

              <ul className="mt-6 grid gap-2.5">
                {BANNER_SIZES.map((item) => (
                  <li
                    key={item.size}
                    className="clay-soft flex items-center justify-between gap-4 rounded-2xl px-4 py-3"
                  >
                    <span>
                      <span className="block text-[0.9rem] font-semibold">{item.name}</span>
                      <span className="mt-0.5 block text-[0.78rem] text-muted-foreground">
                        {item.use}
                      </span>
                    </span>
                    <span className="clay-chip shrink-0 rounded-full px-3 py-1.5 font-mono text-[0.72rem] font-semibold text-brand-ink">
                      {item.size}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-[0.8rem] leading-relaxed text-muted-foreground">
                Every charge, fee and estimated net advertising budget is shown before you
                confirm payment.
              </p>
            </Reveal>

            <Reveal delay={110}>
              <AdsWizardMock />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-9">
            <div className="grid items-start gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-teal-ink uppercase">
                  Ad wallet
                </p>
                <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]">
                  A ledger, not a balance.
                </h2>
                <p className="mt-4 text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                  Your ad wallet is separate from your subscription and every movement is an
                  immutable ledger entry. Deposits, fees, allocations, spend and refunds add
                  up like arithmetic — not a number you have to trust.
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {LEDGER_TYPES.map((item) => (
                    <li
                      key={item}
                      className="clay-chip rounded-full px-3 py-1.5 text-[0.76rem] text-foreground/85"
                    >
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="clay-soft mt-6 rounded-2xl px-4 py-3.5">
                  <p className="text-[0.84rem] leading-relaxed text-foreground/85">
                    Subscription money and ad funds never mix. A lapsed wallet never pauses
                    your website, and a lapsed subscription never touches your balance.
                  </p>
                </div>
              </div>

              <Reveal delay={100} className="clay-soft rounded-[2rem] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[0.72rem] text-muted-foreground">
                    Ad wallet <span className="text-foreground">· Aurora Agency</span>
                  </span>
                  <span className="flex items-center gap-1.5 rounded-full bg-teal/18 px-2.5 py-1 text-[0.64rem] font-semibold text-teal-ink">
                    <ShieldCheck className="size-3" />
                    Immutable ledger
                  </span>
                </div>

                <ul className="mt-4 grid gap-1">
                  {LEDGER_ENTRIES.map((entry) => (
                    <li
                      key={entry.ref}
                      className="flex items-center justify-between gap-3 rounded-xl px-2 py-2 odd:bg-foreground/[0.025]"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[0.8rem] font-medium text-foreground/90">
                          {entry.label}
                        </span>
                        <span className="block truncate text-[0.66rem] text-muted-foreground">
                          {entry.ref}
                        </span>
                      </span>
                      <span
                        className={cn(
                          'shrink-0 font-mono text-[0.78rem] font-semibold tabular-nums',
                          entry.tone === 'teal' && 'text-teal-ink',
                          entry.tone === 'brand' && 'text-brand-ink',
                          entry.tone === 'muted' && 'text-muted-foreground',
                        )}
                      >
                        {entry.amount}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <span className="text-[0.76rem] text-muted-foreground">
                    Balance · 6 ledger entries
                  </span>
                  <span className="font-display text-[1.25rem] leading-none font-semibold tabular-nums">
                    KSh 12,480
                  </span>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal>
              <article className="clay flex h-full flex-col rounded-[2.1rem] p-6 sm:p-8">
                <span className="clay-chip inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold text-foreground/85">
                  <ShieldCheck className="size-3.5 text-brand-ink" />
                  Compliance review
                </span>
                <h2 className="font-display mt-4 text-[1.7rem] leading-[1.03] font-semibold tracking-[-0.03em] text-balance sm:text-[2rem]">
                  Reviewed before anything launches.
                </h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  Every campaign passes a human compliance review before it can go live.
                  Rejected or unreviewed campaigns never launch automatically.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {COMPLIANCE_CHECKS.map((check) => (
                    <li
                      key={check}
                      className="clay-soft flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[0.84rem] text-foreground/85"
                    >
                      <span className="grid size-[1.05rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                        <Check className="size-2.5" />
                      </span>
                      {check}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>

            <Reveal delay={90}>
              <article className="clay-soft flex h-full flex-col rounded-[2.1rem] p-6 sm:p-8">
                <span className="clay-chip inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-[0.7rem] font-semibold text-foreground/85">
                  Provider-independent
                </span>
                <h2 className="font-display mt-4 text-[1.7rem] leading-[1.03] font-semibold tracking-[-0.03em] text-balance sm:text-[2rem]">
                  Any network, same workflow.
                </h2>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground">
                  Ad networks connect through one adapter interface. Bitmedia is the first
                  provider, and more can be added without rebuilding your workflow.
                </p>

                <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {PROVIDER_OPERATIONS.map((operation) => (
                    <li
                      key={operation}
                      className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-foreground/85"
                    >
                      <span className="mt-0.5 grid size-[1.05rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                        <Check className="size-2.5" />
                      </span>
                      {operation}
                    </li>
                  ))}
                </ul>

                <p className="mt-5 text-[0.78rem] leading-relaxed text-muted-foreground">
                  An operation is only marked successful once the provider confirms it —
                  never because we sent the request.
                </p>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-8 sm:py-14">
        <div className={CONTAINER}>
          <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <SectionHeading
              eyebrow="Ads questions"
              tone="teal"
              title="Budgets, banners and the wallet."
              description="Answers about how campaigns are built, reviewed and paid for."
            />
            <Reveal delay={90}>
              <FaqList items={FAQ_GROUPS[3].items} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Your first campaign, <span className="text-ember">properly reviewed.</span>
          </>
        }
        body="Join early access to be among the first advertisers on the platform — we will walk through your first campaign brief together."
      />
    </PageShell>
  )
}
