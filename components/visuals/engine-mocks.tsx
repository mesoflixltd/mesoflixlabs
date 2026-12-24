import {
  AlertCircle,
  Check,
  Globe,
  ShieldCheck,
  Sparkles,
  Upload,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function StudioEditorMock() {
  return (
    <div className="clay relative overflow-hidden rounded-[2.2rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Globe className="size-3.5 text-brand-ink" />
          <span className="text-[0.72rem] text-muted-foreground">
            Editing <span className="text-foreground">Aurora Agency</span>
          </span>
        </div>
        <span className="clay-chip rounded-full px-2.5 py-1 text-[0.64rem] text-teal-ink">
          Draft saved
        </span>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1.45fr_1fr]">
        <div className="clay-soft overflow-hidden rounded-2xl">
          <div className="flex items-center justify-between border-b border-border px-3 py-2">
            <span className="text-[0.62rem] text-muted-foreground">Hero section</span>
            <span className="flex items-center gap-1 rounded-full bg-primary/12 px-2 py-0.5 text-[0.58rem] font-medium text-brand-ink">
              Selected
            </span>
          </div>
          <div className="p-3.5">
            <p className="text-[0.58rem] font-semibold tracking-[0.2em] text-brand-ink uppercase">
              Marketing studio
            </p>
            <p className="font-display mt-2 text-[1.45rem] leading-[1.04] font-semibold tracking-[-0.03em] text-balance">
              We make ambitious brands impossible to ignore.
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              <span className="clay-cta rounded-full px-3 py-1.5 text-[0.66rem] font-semibold">
                Book a strategy call
              </span>
              <span className="clay-chip rounded-full px-3 py-1.5 text-[0.66rem] text-foreground/80">
                See the work
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {['Positioning', 'Paid growth', 'Content'].map((item, index) => (
                <div key={item} className="clay-well rounded-xl p-2.5">
                  <span
                    className={cn(
                      'block h-1 w-6 rounded-full',
                      index === 0 ? 'bg-primary' : index === 1 ? 'bg-teal' : 'bg-gold',
                    )}
                  />
                  <span className="mt-2 block text-[0.68rem] leading-tight text-foreground/90">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid content-start gap-3">
          <div className="clay-soft rounded-2xl p-3">
            <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              Theme
            </p>
            <div className="mt-2.5 flex items-center gap-2">
              <span className="size-5 rounded-full bg-primary" />
              <span className="size-5 rounded-full bg-teal" />
              <span className="size-5 rounded-full bg-gold" />
              <span className="clay-chip size-5 rounded-full" />
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="clay-well rounded-md px-2 py-1 text-[0.62rem]">
                Bricolage
              </span>
              <span className="clay-well rounded-md px-2 py-1 text-[0.62rem] text-muted-foreground">
                Geist
              </span>
            </div>
          </div>

          <div className="clay-soft grid gap-3 rounded-2xl p-3">
            <div className="flex items-center gap-2 text-[0.64rem] text-muted-foreground">
              <Globe className="size-3.5 text-brand-ink" />
              aurora-agency.mesoflixlabs.com
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[0.62rem] text-muted-foreground">v14 · published</span>
              <span className="clay-cta inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.66rem] font-semibold">
                <Upload className="size-3" />
                Publish
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SeoAuditMock() {
  const checks = [
    { label: 'Unique page titles', detail: '24 / 24', ok: true },
    { label: 'Meta descriptions', detail: '22 / 24', ok: false },
    { label: 'Heading structure', detail: 'Pass', ok: true },
    { label: 'Sitemap & robots', detail: 'Valid', ok: true },
    { label: 'Core Web Vitals', detail: '94', ok: true },
  ]

  return (
    <div className="clay relative overflow-hidden rounded-[2.2rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-3.5 text-teal-ink" />
          <span className="text-[0.72rem] text-muted-foreground">
            Technical audit <span className="text-foreground">/aurora-agency</span>
          </span>
        </div>
        <span className="clay-chip rounded-full px-2.5 py-1 text-[0.64rem] text-foreground/80">
          41 checks
        </span>
      </div>

      <ul className="mt-4 grid gap-1.5">
        {checks.map((check) => (
          <li
            key={check.label}
            className="clay-soft flex items-center justify-between gap-3 rounded-xl px-3 py-2.5"
          >
            <span className="flex min-w-0 items-center gap-2 text-[0.74rem] text-foreground/90">
              <span
                className={cn(
                  'grid size-4 shrink-0 place-items-center rounded-full',
                  check.ok ? 'bg-teal/18 text-teal-ink' : 'bg-gold/25 text-[#7a4d05] dark:text-gold',
                )}
              >
                {check.ok ? (
                  <Check className="size-2.5" />
                ) : (
                  <AlertCircle className="size-2.5" />
                )}
              </span>
              <span className="truncate">{check.label}</span>
            </span>
            <span
              className={cn(
                'shrink-0 text-[0.68rem]',
                check.ok ? 'text-muted-foreground' : 'text-[#a4530a] dark:text-gold',
              )}
            >
              {check.detail}
            </span>
          </li>
        ))}
      </ul>

      <div className="clay-soft mt-3 rounded-2xl p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[0.68rem] font-medium text-foreground">
            <Sparkles className="size-3.5 text-brand-ink" />
            AI suggestion
          </span>
          <span className="rounded-full bg-gold/25 px-2 py-0.5 text-[0.6rem] font-medium text-[#7a4d05] dark:text-gold">
            Needs your approval
          </span>
        </div>
        <p className="clay-well mt-2 rounded-lg px-2.5 py-2 text-[0.68rem] leading-relaxed text-muted-foreground">
          <span className="text-foreground/85">Title:</span> Brand strategy for coaches
          in Nairobi — Aurora Agency
        </p>
        <p className="mt-1.5 text-[0.62rem] text-muted-foreground">
          Nothing is published until you approve it.
        </p>
      </div>
    </div>
  )
}

export function AdsWizardMock() {
  return (
    <div className="clay relative overflow-hidden rounded-[2.2rem] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[0.72rem] text-muted-foreground">
          Campaign wizard <span className="text-foreground">/ step 3 of 3</span>
        </span>
        <div className="flex items-center gap-1">
          {['Offer', 'Audience', 'Creative'].map((step, index) => (
            <span
              key={step}
              className={cn(
                'rounded-full px-2 py-1 text-[0.6rem] font-semibold',
                index === 2
                  ? 'clay-cta'
                  : index < 2
                    ? 'clay-well text-foreground/75'
                    : 'text-muted-foreground',
              )}
            >
              {step}
            </span>
          ))}
        </div>
      </div>

      <div className="clay-soft mt-4 rounded-2xl p-3">
        <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Rendered creatives
        </p>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <div className="clay-gold relative grid aspect-[300/250] w-[6.25rem] shrink-0 place-items-end overflow-hidden rounded-lg p-2">
            <span className="text-[0.56rem] leading-[1.15] font-semibold">
              Trade with evidence, not hype.
            </span>
          </div>
          <div className="relative grid aspect-[300/600] w-[3.6rem] shrink-0 place-items-end overflow-hidden rounded-lg bg-foreground p-1.5 text-background">
            <span className="text-[0.46rem] leading-[1.15] font-semibold">
              Master the charts in 6 weeks.
            </span>
          </div>
          <div className="clay-teal relative grid aspect-[728/90] w-[13rem] shrink-0 place-items-center overflow-hidden rounded-lg px-2">
            <span className="truncate text-[0.5rem] font-semibold whitespace-nowrap">
              Learn to trade with evidence.
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {['300 × 250', '300 × 600', '728 × 90'].map((size) => (
            <span
              key={size}
              className="clay-well rounded-md px-2 py-0.5 text-[0.6rem] text-muted-foreground"
            >
              {size}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="clay-soft rounded-2xl p-3">
          <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Before you pay
          </p>
          <dl className="mt-2 grid gap-1.5 text-[0.7rem]">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Top-up</dt>
              <dd className="tabular-nums">KSh 5,000</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Fees</dt>
              <dd className="tabular-nums text-brand-ink">KSh 250</dd>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-1.5">
              <dt className="text-foreground">Net ad budget</dt>
              <dd className="font-semibold tabular-nums text-teal-ink">KSh 4,750</dd>
            </div>
          </dl>
        </div>

        <div className="clay-soft rounded-2xl p-3">
          <p className="text-[0.6rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Compliance review
          </p>
          <ul className="mt-2 grid gap-1.5 text-[0.7rem]">
            {['Destination verified', 'Claims reviewed', 'Network rules checked'].map(
              (item) => (
                <li key={item} className="flex items-center gap-2 text-foreground/85">
                  <span className="grid size-4 place-items-center rounded-full bg-teal/18 text-teal-ink">
                    <Check className="size-2.5" />
                  </span>
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}
