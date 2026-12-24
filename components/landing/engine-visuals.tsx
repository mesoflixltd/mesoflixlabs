import {
  AlertCircle,
  Check,
  Globe,
  ShieldCheck,
  Sparkles,
  Type,
  Upload,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export function StudioVisual() {
  return (
    <div className="glass grain relative overflow-hidden rounded-[1.9rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Type className="size-3.5 text-mint" />
          <span className="text-[0.72rem] text-muted-foreground">
            Editing <span className="text-foreground">Aurora Agency</span>
          </span>
        </div>
        <span className="clay-chip rounded-full px-2.5 py-1 text-[0.64rem] text-mint">
          Draft saved
        </span>
      </div>

      <div className="glass-mid mt-4 grid gap-3 rounded-2xl p-3">
        <div>
          <p className="text-[0.58rem] font-medium tracking-[0.2em] text-amber uppercase">
            Marketing studio
          </p>
          <p className="font-display mt-1.5 text-[1.6rem] leading-[1.05] font-semibold tracking-[-0.03em]">
            We make ambitious brands impossible to ignore.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="clay-amber rounded-full px-3 py-1.5 text-[0.68rem] font-semibold">
              Book a strategy call
            </span>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[0.68rem] text-foreground/80">
              See the work
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {['Positioning', 'Paid growth', 'Content'].map((item, i) => (
            <div key={item} className="glass-low rounded-xl p-2.5">
              <span
                className={cn(
                  'block h-1 w-6 rounded-full',
                  i === 0 ? 'bg-mint' : i === 1 ? 'bg-amber' : 'bg-white/25',
                )}
              />
              <span className="mt-2 block text-[0.68rem] leading-tight text-foreground/90">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="glass-low rounded-2xl p-3">
          <p className="text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
            Theme
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            {['bg-mint', 'bg-amber', 'bg-foreground', 'bg-white/20'].map((swatch, i) => (
              <span
                key={swatch}
                className={cn(
                  'size-5 rounded-full',
                  swatch,
                  i === 0 && 'ring-2 ring-mint/40 ring-offset-2 ring-offset-[#0a1118]',
                )}
              />
            ))}
          </div>
          <div className="mt-3 flex items-center gap-1.5">
            <span className="rounded-md bg-white/[0.07] px-2 py-1 text-[0.62rem]">
              Bricolage
            </span>
            <span className="rounded-md bg-white/[0.04] px-2 py-1 text-[0.62rem] text-muted-foreground">
              Geist
            </span>
          </div>
        </div>

        <div className="glass-low grid content-between gap-3 rounded-2xl p-3">
          <div className="flex items-center gap-2 text-[0.66rem] text-muted-foreground">
            <Globe className="size-3.5 text-mint" />
            aurora-agency.mesoflixlabs.com
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[0.62rem] text-muted-foreground">v14 · published</span>
            <span className="clay-mint inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.66rem] font-semibold">
              <Upload className="size-3" />
              Publish
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function SeoVisual() {
  const checks = [
    { label: 'Unique page titles', detail: '24 / 24', ok: true },
    { label: 'Meta descriptions', detail: '22 / 24', ok: false },
    { label: 'Heading structure', detail: 'Pass', ok: true },
    { label: 'Sitemap & robots', detail: 'Valid', ok: true },
    { label: 'Core Web Vitals', detail: '94', ok: true },
  ]

  return (
    <div className="glass grain relative overflow-hidden rounded-[1.9rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-3.5 text-mint" />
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
            className="glass-low flex items-center justify-between gap-3 rounded-xl px-3 py-2.5"
          >
            <span className="flex min-w-0 items-center gap-2 text-[0.74rem] text-foreground/90">
              <span
                className={cn(
                  'grid size-4 shrink-0 place-items-center rounded-full',
                  check.ok ? 'bg-mint/15 text-mint' : 'bg-amber/15 text-amber',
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
                check.ok ? 'text-muted-foreground' : 'text-amber',
              )}
            >
              {check.detail}
            </span>
          </li>
        ))}
      </ul>

      <div className="glass-mid mt-3 rounded-2xl p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5 text-[0.68rem] text-foreground">
            <Sparkles className="size-3.5 text-amber" />
            AI suggestions
          </span>
          <span className="rounded-full bg-amber/15 px-2 py-0.5 text-[0.6rem] font-medium text-amber">
            Needs your approval
          </span>
        </div>
        <p className="mt-2 rounded-lg bg-white/[0.04] px-2.5 py-2 text-[0.68rem] leading-relaxed text-muted-foreground">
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

export function AdsVisual() {
  return (
    <div className="glass grain relative overflow-hidden rounded-[1.9rem] p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.72rem] text-muted-foreground">
          Campaign wizard <span className="text-foreground">/ step 3 of 3</span>
        </span>
        <div className="flex items-center gap-1">
          {['Offer', 'Audience', 'Creative'].map((step, i) => (
            <span
              key={step}
              className={cn(
                'rounded-full px-2 py-1 text-[0.6rem] font-medium',
                i === 2
                  ? 'clay-mint'
                  : i < 2
                    ? 'bg-white/[0.07] text-foreground/70'
                    : 'text-muted-foreground',
              )}
            >
              {step}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-mid mt-4 rounded-2xl p-3">
        <p className="text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
          Rendered creatives
        </p>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <div className="clay-amber relative grid aspect-[300/250] w-[6.25rem] shrink-0 place-items-end overflow-hidden rounded-lg p-2">
            <span className="text-[0.56rem] leading-[1.15] font-semibold">
              Trade with evidence, not hype.
            </span>
            <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-black/30" />
          </div>
          <div className="clay-ink relative grid aspect-[300/600] w-[3.6rem] shrink-0 place-items-end overflow-hidden rounded-lg p-1.5">
            <span className="text-[0.46rem] leading-[1.15] font-semibold text-foreground/90">
              Master the charts in 6 weeks.
            </span>
            <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-mint" />
          </div>
          <div className="clay-ink relative grid aspect-[728/90] w-[13rem] shrink-0 place-items-center overflow-hidden rounded-lg px-2">
            <span className="truncate text-[0.5rem] font-semibold whitespace-nowrap text-foreground/90">
              Learn to trade with evidence.
            </span>
          </div>
        </div>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {['300 × 250', '300 × 600', '728 × 90'].map((size) => (
            <span
              key={size}
              className="rounded-md bg-white/[0.05] px-2 py-0.5 text-[0.6rem] text-muted-foreground"
            >
              {size}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <div className="glass-low rounded-2xl p-3">
          <p className="text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
            Before you pay
          </p>
          <dl className="mt-2 grid gap-1.5 text-[0.7rem]">
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Top-up</dt>
              <dd className="tabular-nums">KSh 5,000</dd>
            </div>
            <div className="flex items-center justify-between">
              <dt className="text-muted-foreground">Fees</dt>
              <dd className="tabular-nums text-amber">KSh 250</dd>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.07] pt-1.5">
              <dt className="text-foreground">Net ad budget</dt>
              <dd className="font-semibold tabular-nums text-mint">KSh 4,750</dd>
            </div>
          </dl>
        </div>

        <div className="glass-low rounded-2xl p-3">
          <p className="text-[0.6rem] tracking-[0.18em] text-muted-foreground uppercase">
            Compliance review
          </p>
          <ul className="mt-2 grid gap-1.5 text-[0.7rem]">
            {['Destination verified', 'Claims reviewed', 'Network rules checked'].map(
              (item) => (
                <li key={item} className="flex items-center gap-2 text-foreground/85">
                  <span className="grid size-4 place-items-center rounded-full bg-mint/15 text-mint">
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
