'use client'

import { useState } from 'react'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/landing/reveal'
import { cn } from '@/lib/utils'

type Billing = 'monthly' | 'annual'

const PLANS = [
  {
    name: 'Launch',
    tagline: 'For your first site and your first customers.',
    monthly: 1900,
    annual: 1520,
    highlighted: false,
    features: [
      '1 website',
      'MesoflixLabs subdomain',
      'Studio section editor',
      'Weekly technical audits',
      '10 AI SEO generations a month',
      '1 editor seat',
    ],
  },
  {
    name: 'Growth',
    tagline: 'For the business that is already selling.',
    monthly: 4900,
    annual: 3920,
    highlighted: true,
    features: [
      '3 websites',
      'Custom domain with guided DNS and SSL',
      'Daily audits and keyword tracking',
      'Google Search Console integration',
      '100 AI generations a month',
      'Ads wallet and banner studio',
      '5 seats with roles',
    ],
  },
  {
    name: 'Scale',
    tagline: 'For teams running several offers at once.',
    monthly: 12900,
    annual: 10320,
    highlighted: false,
    features: [
      '10 websites',
      'Everything in Growth',
      '500 AI generations a month',
      'Priority crawl queue',
      'Full role set: admin, editor, analyst',
      'Audit log access',
      'Priority support',
    ],
  },
]

const numberFormat = new Intl.NumberFormat('en-KE')

export function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly')

  return (
    <section id="pricing" className="relative scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col items-start gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.64rem] font-medium tracking-[0.24em] text-mint uppercase">
              Pricing
            </p>
            <h2 className="font-display mt-4 text-[2.1rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[3.1rem]">
              One subscription replaces three services.
            </h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-muted-foreground text-pretty">
              Studio, SEO and the ads desk are included in every plan — what changes is
              how much you run and how much you can automate.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing period"
            className="glass-mid flex items-center gap-1 rounded-full p-1"
          >
            {(
              [
                { id: 'monthly', label: 'Monthly' },
                { id: 'annual', label: 'Annual · save 20%' },
              ] as const
            ).map((option) => (
              <button
                key={option.id}
                type="button"
                aria-pressed={billing === option.id}
                onClick={() => setBilling(option.id)}
                className={cn(
                  'rounded-full px-4 py-2 text-[0.78rem] font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none',
                  billing === option.id
                    ? 'clay-mint'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-3">
          {PLANS.map((plan, index) => {
            const price = billing === 'monthly' ? plan.monthly : plan.annual
            const card = (
              <article
                className={cn(
                  'flex h-full flex-col p-6 sm:p-7',
                  plan.highlighted
                    ? 'rounded-[1.95rem] bg-[#070d12]'
                    : 'glass rounded-[1.9rem]',
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[1.3rem] leading-none font-semibold tracking-[-0.025em]">
                      {plan.name}
                    </h3>
                    <p className="mt-2 text-[0.82rem] leading-snug text-muted-foreground">
                      {plan.tagline}
                    </p>
                  </div>
                  {plan.highlighted && (
                    <span className="clay-amber shrink-0 rounded-full px-2.5 py-1 text-[0.62rem] font-semibold">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-7 flex items-end gap-1.5">
                  <span className="font-display text-[2.5rem] leading-none font-semibold tracking-[-0.04em] tabular-nums">
                    {numberFormat.format(price)}
                  </span>
                  <span className="pb-1 text-[0.8rem] text-muted-foreground">
                    KSh / month
                  </span>
                </div>
                <p className="mt-2 text-[0.72rem] text-muted-foreground">
                  {billing === 'annual'
                    ? 'Billed yearly · two months free'
                    : 'Billed monthly · cancel anytime'}
                </p>

                <a
                  href="#early-access"
                  className={cn(
                    'mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.86rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
                    plan.highlighted
                      ? 'clay-mint'
                      : 'glass-mid text-foreground hover:bg-white/[0.08]',
                  )}
                >
                  {plan.highlighted ? 'Choose Growth' : `Start with ${plan.name}`}
                  <ArrowUpRight className="size-4" />
                </a>

                <ul className="mt-7 grid gap-2.5 border-t border-white/[0.07] pt-6">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-mint/12 text-mint">
                        <Check className="size-2.5" />
                      </span>
                      <span className="text-[0.84rem] leading-snug text-foreground/85">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            )

            return (
              <Reveal key={plan.name} delay={index * 90} className="h-full">
                {plan.highlighted ? (
                  <div className="h-full rounded-[2rem] bg-gradient-to-b from-mint/70 via-mint/15 to-transparent p-[1px] shadow-[0_40px_80px_-40px_rgba(79,233,198,0.35)]">
                    {card}
                  </div>
                ) : (
                  card
                )}
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <p className="mt-6 max-w-3xl text-[0.78rem] leading-relaxed text-muted-foreground">
            Prices in Kenyan shillings, paid by card or M-Pesa through Paystack.
            Advertising spend lives in a separate prepaid wallet — your subscription
            never pays for ads, and your ad balance never pays for your subscription.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
