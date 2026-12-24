import type { Metadata } from 'next'
import { Check } from 'lucide-react'
import { PlanCompare } from '@/components/pricing/plan-compare'
import { PricingPlans } from '@/components/pricing/pricing-plans'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { FaqList } from '@/components/site/faq-list'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'One subscription for your website studio, SEO workspace and ad desk. Compare the Launch, Growth and Scale plans for MesoflixLabs.',
}

const SEPARATE = [
  {
    icon: 'mappin',
    title: 'Domains are billed separately',
    body: 'Connecting a domain you own is included from Growth upward. Registering or renewing a domain through us is charged at its registration cost, never hidden inside the plan.',
  },
  {
    icon: 'wallet',
    title: 'Ads run on a prepaid wallet',
    body: 'Advertising is never paid from your subscription. You top up an ad wallet for campaigns, and every deposit, fee, allocation and refund is written to an immutable ledger.',
  },
  {
    icon: 'bulb',
    title: 'AI drafts use a monthly quota',
    body: 'Each plan includes a set number of AI SEO drafts per month — 10, 100 or 500. Quotas reset each billing period, and generated drafts always wait for your approval.',
  },
]

const BILLING_POINTS = [
  'Card and M-Pesa payments through Paystack',
  'Manual M-Pesa renewal where recurring authorisation is unavailable',
  'Receipt in your billing history for every charge and top-up',
  'Payment webhooks verified and processed idempotently',
  'Cancel anytime — your plan stays active to the end of the period you paid for',
]

const PRICING_FAQS = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes. Upgrades take effect immediately with a prorated charge, and downgrades apply from your next billing date. Your websites, audits and ledger history stay intact either way.',
  },
  {
    q: 'Is annual billing cheaper?',
    a: 'Yes. Annual plans save the equivalent of two months — about 20% — compared with paying monthly, and they are billed once per year in Kenyan shillings.',
  },
  {
    q: 'What happens to my website if I cancel?',
    a: 'Your plan stays active until the end of the period you paid for. After that a grace period applies, then publishing pauses behind a professional paused page. Nothing is deleted, and publishing resumes once payment is confirmed.',
  },
  {
    q: 'Do I need a paid plan to try MesoflixLabs?',
    a: 'Early-access members get a guided first workspace so you can publish a real page before choosing a plan. We will announce the exact trial details with your invite.',
  },
  {
    q: 'Does my subscription include an advertising budget?',
    a: 'No. Your subscription pays for access to the platform. Campaign spend comes from your prepaid ad wallet, and the two balances never mix.',
  },
  {
    q: 'Which plans can connect my own domain?',
    a: 'Custom domains with guided DNS, verification and automatic SSL are included from Growth upward. Launch includes a MesoflixLabs subdomain so you can go live before buying a domain.',
  },
]

export default function PricingPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Pricing"
        title={
          <>
            One subscription replaces <span className="text-ember">three services.</span>
          </>
        }
        description="Studio, SEO and the ads desk are included in every plan. What changes is how much you run, how many people help and how much you can automate."
      />

      <section className="relative pb-6">
        <div className={CONTAINER}>
          <PricingPlans />
        </div>
      </section>

      <section className="relative py-14 sm:py-20">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Every feature"
            tone="teal"
            title="Compare Launch, Growth and Scale."
            description="A clear line for every module. Anything marked as included is available from the day your workspace opens."
          />
          <Reveal className="mt-9">
            <PlanCompare />
          </Reveal>
        </div>
      </section>

      <section className="relative py-4 sm:py-8">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Outside the plan"
            title="Three things we keep deliberately separate."
            description="No surprise charges and no shared balances. Here is what lives outside your subscription and why."
          />
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {SEPARATE.map((item, index) => (
              <Reveal key={item.title} delay={index * 90}>
                <article className="clay flex h-full flex-col gap-4 rounded-[1.9rem] p-6">
                  <ClayIcon name={item.icon} />
                  <h3 className="font-display text-[1.24rem] leading-tight font-semibold tracking-[-0.025em]">
                    {item.title}
                  </h3>
                  <p className="text-[0.88rem] leading-relaxed text-muted-foreground">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-14 sm:py-20">
        <div className={CONTAINER}>
          <div className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                  Billing
                </p>
                <h2 className="font-display mt-3.5 text-[1.9rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.4rem]">
                  Paid in shillings. Receipted every time.
                </h2>
                <p className="mt-4 max-w-md text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                  MesoflixLabs is built for Kenyan entrepreneurs first, so M-Pesa sits
                  beside cards as a first-class way to pay.
                </p>
              </div>

              <ul className="grid content-center gap-3">
                {BILLING_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 grid size-[1.15rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                      <Check className="size-3" />
                    </span>
                    <span className="text-[0.9rem] leading-relaxed text-foreground/85">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-6 sm:py-12">
        <div className={CONTAINER}>
          <div className="grid gap-9 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <SectionHeading
              eyebrow="Pricing questions"
              tone="teal"
              title="Before you pick a plan."
              description="A few practical answers about switching, cancelling and how billing works."
            />
            <Reveal delay={90}>
              <FaqList items={PRICING_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Start on any plan — <span className="text-ember">cancel anytime.</span>
          </>
        }
        body="Early-access members get founding pricing locked for their first year, plus a guided setup of your first website, audit and campaign."
      />
    </PageShell>
  )
}
