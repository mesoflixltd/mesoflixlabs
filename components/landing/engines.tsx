import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { AdsVisual, SeoVisual, StudioVisual } from '@/components/landing/engine-visuals'
import { Reveal } from '@/components/landing/reveal'
import { cn } from '@/lib/utils'

type EngineBlockProps = {
  id: string
  step: string
  kicker: string
  title: string
  body: string
  features: string[]
  footnote: string
  visual: ReactNode
  reverse?: boolean
}

function EngineBlock({
  id,
  step,
  kicker,
  title,
  body,
  features,
  footnote,
  visual,
  reverse,
}: EngineBlockProps) {
  return (
    <article
      id={id}
      className="relative grid scroll-mt-28 items-center gap-8 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16"
    >
      <Reveal className={cn(reverse && 'lg:order-2')}>
        <div className="flex items-center gap-3">
          <span className="clay-chip grid size-9 place-items-center rounded-2xl text-[0.7rem] font-semibold text-mint">
            {step}
          </span>
          <span className="text-[0.64rem] font-medium tracking-[0.22em] text-muted-foreground uppercase">
            {kicker}
          </span>
        </div>

        <h3 className="font-display mt-5 text-[2rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-[2.55rem]">
          {title}
        </h3>

        <p className="mt-4 max-w-xl text-[0.97rem] leading-relaxed text-muted-foreground text-pretty">
          {body}
        </p>

        <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span className="mt-0.5 grid size-[1.15rem] shrink-0 place-items-center rounded-full bg-mint/12 text-mint">
                <Check className="size-3" />
              </span>
              <span className="text-[0.87rem] leading-snug text-foreground/88">
                {feature}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[0.78rem] text-muted-foreground/75">{footnote}</p>
      </Reveal>

      <Reveal className={cn(reverse && 'lg:order-1')} delay={120}>
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(55%_55%_at_50%_50%,rgba(79,233,198,0.12),transparent_72%)] blur-xl"
          />
          {visual}
        </div>
      </Reveal>
    </article>
  )
}

export function Engines() {
  return (
    <section id="engines" className="relative pt-10 pb-6 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <p className="text-[0.64rem] font-medium tracking-[0.24em] text-mint uppercase">
            The platform
          </p>
          <h2 className="font-display mt-4 text-[2.2rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[3.2rem]">
            One platform. <span className="text-aurora">Three engines.</span>
          </h2>
          <p className="mt-5 text-[0.97rem] leading-relaxed text-muted-foreground text-pretty">
            Most entrepreneurs bolt together a website builder, an SEO tool and an ads
            manager — then pay an agency to connect them. MesoflixLabs runs all three
            from one workspace, on one subscription, against one plan for your business.
          </p>
        </Reveal>

        <EngineBlock
          id="studio"
          step="01"
          kicker="MesoflixLabs Studio"
          title="Your website, without the agency."
          body="Pick a studio-grade template, make it yours section by section, and publish a fast, search-ready site on your own domain. No plugins, no developers, no waiting on the web guy."
          features={[
            'Template marketplace with live previews',
            'Structured section editor',
            'Mobile and desktop previews',
            'Publish, unpublish and roll back',
            'Custom domain with guided DNS and SSL',
            'Media library and logo management',
          ]}
          footnote="Studio is included from the Launch plan upward."
          visual={<StudioVisual />}
        />

        <EngineBlock
          id="seo"
          step="02"
          kicker="MesoflixLabs SEO"
          title="Rank for what your customers actually search."
          body="A technical crawler reads every page of your site, checks what search engines care about, and hands you a prioritised list. Search Console data and keyword tracking show you what is working over time."
          features={[
            'Full technical crawl of your pages',
            'Broken links, missing meta, duplicate titles',
            'Search Console clicks, CTR and position',
            'Keyword position tracking',
            'Core Web Vitals reporting',
            'AI titles, metas and FAQs you approve',
          ]}
          footnote="We give you the engine and the evidence — never a promise of rankings."
          visual={<SeoVisual />}
          reverse
        />

        <EngineBlock
          id="ads"
          step="03"
          kicker="MesoflixLabs Ads"
          title="Traffic is only the start. Promote it properly."
          body="Build a campaign in three steps, let the banner studio render every size you need, and launch against a budget you can see up front. Your ad wallet sits apart from your subscription, with a ledger entry for every shilling."
          features={[
            'Three-step campaign wizard',
            'Banner studio for 300×250, 300×600 and 728×90',
            'Provider-independent ad network adapters',
            'Compliance review before launch',
            'Prepaid wallet with an immutable ledger',
            'Fees and net budget shown before you pay',
          ]}
          footnote="Advertising spend is always separate from your subscription."
          visual={<AdsVisual />}
        />
      </div>
    </section>
  )
}
