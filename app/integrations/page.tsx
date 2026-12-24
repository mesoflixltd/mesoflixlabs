import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Check, Lock, RefreshCw } from 'lucide-react'
import { ClayIcon } from '@/components/site/clay-icon'
import { CtaBand } from '@/components/site/cta-band'
import { PageHero } from '@/components/site/page-hero'
import { PageShell } from '@/components/site/page-shell'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

export const metadata: Metadata = {
  title: 'Integrations',
  description:
    'Connect Paystack, Google Search Console, domains, Bitmedia and optional industry partners through managed, replaceable MesoflixLabs integrations.',
}

const INTEGRATIONS = [
  {
    icon: 'wallet',
    name: 'Paystack',
    category: 'Payments',
    status: 'Core · at launch',
    body: 'Subscriptions and ad wallet top-ups by card and M-Pesa, with verified webhooks, idempotent processing and refund handling.',
    points: ['Card subscriptions', 'M-Pesa payment initiation', 'Manual M-Pesa renewals', 'Webhook verification and reconciliation'],
  },
  {
    icon: 'zoom',
    name: 'Google Search Console',
    category: 'Search data',
    status: 'Growth +',
    body: 'Authorise a property with Google OAuth and bring real search data into the SEO workspace beside your audit results.',
    points: ['OAuth property connection', 'Clicks, impressions, CTR, position', 'Indexing information', 'Sitemap submission'],
  },
  {
    icon: 'mappin',
    name: 'Domain Name API',
    category: 'Domains',
    status: 'Billed separately',
    body: 'Register, renew and manage customer domains from Studio, alongside guided DNS and automatic SSL for domains you already own.',
    points: ['Domain registration', 'Renewal reminders and billing', 'Transfer support', 'Status monitoring'],
  },
  {
    icon: 'megaphone',
    name: 'Bitmedia',
    category: 'Advertising',
    status: 'Growth +',
    body: 'The first ad network adapter: run the full campaign lifecycle and pull reporting into your ads desk.',
    points: ['Create, edit, pause and resume campaigns', 'Creative uploads', 'Impression, click and spend reporting', 'Unused balance reconciliation'],
  },
  {
    icon: 'chart',
    name: 'Deriv Partners',
    category: 'Industry · optional',
    status: 'Optional module',
    body: 'An optional partner connection for trading educators. It is never required to build or run a website, and you can switch it off anytime.',
    points: ['Partner attribution links', 'Explicit permission to connect', 'Never required for Studio or SEO', 'Removable at any time'],
  },
]

const MANAGEMENT = [
  { title: 'Connection status', body: 'See at a glance what is connected, waiting or needs attention.' },
  { title: 'Credential management', body: 'Keys are stored encrypted on the server and never exposed in frontend code.' },
  { title: 'Permission management', body: 'Each connection asks only for the scopes it needs, and you can revoke them.' },
  { title: 'Error reporting', body: 'Failed calls and expired tokens surface in plain language.' },
  { title: 'Connection testing', body: 'Re-test a connection after changing keys or DNS without waiting for a job.' },
  { title: 'Last sync timestamp', body: 'Know how fresh the data is before you make a decision with it.' },
]

export default function IntegrationsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Integrations"
        tone="teal"
        title={
          <>
            One platform, <span className="text-ember">wired into your stack.</span>
          </>
        }
        description="Payments, search data, domains and advertising connect through managed integrations. Each one shows its status, permissions and last sync in the same place."
        actions={
          <>
            <Link href="/early-access" className={btnPrimary}>
              Claim early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link href="/pricing" className={btnSecondary}>
              See plan access
            </Link>
          </>
        }
        art={{
          src: '/images/platform-3d.png',
          alt: 'Clay illustration of a website block connected to a search block and a megaphone block',
          width: 1344,
          height: 756,
        }}
      />

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <SectionHeading
            eyebrow="Connected services"
            title="Five connections at launch. More without a rebuild."
            description="Every integration sits behind a stable adapter, so adding a provider later never changes your website engine or your workflow."
          />

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {INTEGRATIONS.map((integration, index) => (
              <Reveal key={integration.name} delay={index * 70} className="h-full">
                <article className="clay flex h-full flex-col rounded-[1.95rem] p-6">
                  <div className="flex items-start justify-between gap-3">
                    <ClayIcon name={integration.icon} />
                    <span className="clay-chip rounded-full px-2.5 py-1 text-[0.64rem] font-semibold text-foreground/80">
                      {integration.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
                    {integration.name}
                  </h3>
                  <p className="mt-2.5 text-[0.87rem] leading-relaxed text-muted-foreground">
                    {integration.body}
                  </p>

                  <ul className="mt-5 grid gap-2">
                    {integration.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[0.84rem] leading-snug text-foreground/85"
                      >
                        <span className="mt-0.5 grid size-[1.05rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                          <Check className="size-2.5" />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-border pt-5 text-[0.72rem]">
                    <span className="text-muted-foreground">Availability</span>
                    <span className="font-semibold text-brand-ink">{integration.status}</span>
                  </div>
                </article>
              </Reveal>
            ))}

            <Reveal delay={350} className="h-full">
              <article className="clay-well flex h-full flex-col justify-between gap-5 rounded-[1.95rem] p-6">
                <div>
                  <span className="clay-icon-well grid size-12 place-items-center rounded-[1.15rem]">
                    <RefreshCw className="size-5 text-brand-ink" aria-hidden />
                  </span>
                  <h3 className="font-display mt-5 text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
                    More on the way
                  </h3>
                  <p className="mt-2.5 text-[0.87rem] leading-relaxed text-muted-foreground">
                    Additional ad networks, broker partners and analytics tools are planned
                    as optional modules. If there is one you need, tell us.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[0.84rem] font-semibold text-brand-ink transition-colors hover:text-foreground"
                >
                  Suggest an integration
                  <ArrowUpRight className="size-3.5" />
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-10 sm:py-16">
        <div className={CONTAINER}>
          <div className="clay relative overflow-hidden rounded-[2.3rem] p-6 sm:p-9">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
              <div>
                <p className="text-[0.66rem] font-semibold tracking-[0.24em] text-brand-ink uppercase">
                  Managed connections
                </p>
                <h2 className="font-display mt-3.5 text-[1.9rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.5rem]">
                  Every connection, visible and reversible.
                </h2>
                <p className="mt-4 max-w-md text-[0.94rem] leading-relaxed text-muted-foreground text-pretty">
                  No hidden keys in a config file and no black-box sync. Each integration is
                  a managed connection with a clear owner, purpose and off switch.
                </p>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {MANAGEMENT.map((item) => (
                  <li key={item.title} className="clay-soft rounded-2xl p-4">
                    <span className="block text-[0.88rem] font-semibold">{item.title}</span>
                    <span className="mt-1 block text-[0.8rem] leading-relaxed text-muted-foreground">
                      {item.body}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-8 sm:py-12">
        <div className={CONTAINER}>
          <div className="clay-soft flex flex-col gap-5 rounded-[2.3rem] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <ClayIcon name="lock" />
              <div>
                <h2 className="font-display text-[1.35rem] leading-tight font-semibold tracking-[-0.025em]">
                  Keys stay on the server.
                </h2>
                <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-muted-foreground">
                  Integration credentials are encrypted and never sent to the browser.
                  Incoming webhooks are verified by signature, and third-party API access is
                  scoped to the minimum a connection needs.
                </p>
              </div>
            </div>
            <span className="clay-chip inline-flex shrink-0 items-center gap-2 self-start rounded-full px-3.5 py-2 text-[0.76rem] font-medium text-foreground/85 sm:self-center">
              <Lock className="size-3.5 text-teal-ink" />
              Encrypted at rest
            </span>
          </div>
        </div>
      </section>

      <CtaBand
        title={
          <>
            Bring your stack. <span className="text-ember">Skip the glue work.</span>
          </>
        }
        body="Join early access and tell us which tools you already use. We will make sure your workspace is connected on day one."
      />
    </PageShell>
  )
}
