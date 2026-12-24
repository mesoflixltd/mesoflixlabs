import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CONTAINER } from '@/lib/site'

const ENGINES = [
  {
    href: '/studio',
    step: '01',
    kicker: 'MesoflixLabs Studio',
    title: 'Your website, without the agency.',
    body: 'Pick a studio-grade template, make it yours section by section, and publish a fast, search-ready site on your own domain.',
    points: [
      'Template marketplace with live previews',
      'Structured section editor and rollback',
      'Custom domain with guided DNS and SSL',
    ],
    cta: 'Explore Studio',
    image: {
      src: '/images/studio-3d.png',
      alt: 'Clay illustration of a website layout with a pencil and colour swatches',
      width: 1344,
      height: 756,
    },
  },
  {
    href: '/seo',
    step: '02',
    kicker: 'MesoflixLabs SEO',
    title: 'Rank for what your customers actually search.',
    body: 'A technical crawler reads every page, checks what search engines care about, and hands you a prioritised list. Search Console data shows what is working.',
    points: [
      'Technical crawl and Core Web Vitals',
      'Search Console clicks, CTR and position',
      'AI drafts you approve — never auto-published',
    ],
    cta: 'Explore SEO',
    image: {
      src: '/images/seo-3d.png',
      alt: 'Clay illustration of a magnifying glass over rising bar charts, an arrow and a target',
      width: 1152,
      height: 864,
    },
  },
  {
    href: '/ads',
    step: '03',
    kicker: 'MesoflixLabs Ads',
    title: 'Traffic is only the start. Promote it properly.',
    body: 'Build a campaign in three steps, let the banner studio render every size you need, and launch against a budget you can see up front.',
    points: [
      'Three-step campaign wizard',
      'Banners in 300×250, 300×600 and 728×90',
      'Prepaid wallet with an immutable ledger',
    ],
    cta: 'Explore Ads',
    image: {
      src: '/images/ads-3d.png',
      alt: 'Clay illustration of a megaphone surrounded by ad creatives and a target',
      width: 1152,
      height: 864,
    },
  },
]

export function EnginesOverview() {
  return (
    <section id="engines" className="relative scroll-mt-24 py-14 sm:py-20">
      <div className={CONTAINER}>
        <SectionHeading
          eyebrow="The platform"
          title={
            <>
              One platform. <span className="text-ember">Three engines.</span>
            </>
          }
          description="Most entrepreneurs bolt together a website builder, an SEO tool and an ads manager — then pay an agency to connect them. MesoflixLabs runs all three from one workspace, on one subscription, against one plan for your business."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {ENGINES.map((engine, index) => (
            <Reveal key={engine.href} delay={index * 100} className="h-full">
              <article className="clay flex h-full flex-col rounded-[2.1rem] p-2 transition-transform duration-500 hover:-translate-y-1">
                <div className="clay-art overflow-hidden rounded-[1.7rem]">
                  <Image
                    src={engine.image.src}
                    alt={engine.image.alt}
                    width={engine.image.width}
                    height={engine.image.height}
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="clay-chip grid size-8 place-items-center rounded-xl text-[0.68rem] font-bold text-brand-ink">
                      {engine.step}
                    </span>
                    <span className="text-[0.64rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                      {engine.kicker}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-[1.5rem] leading-[1.05] font-semibold tracking-[-0.03em] text-balance">
                    {engine.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-muted-foreground text-pretty">
                    {engine.body}
                  </p>

                  <ul className="mt-5 grid gap-2.5">
                    {engine.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-0.5 grid size-[1.1rem] shrink-0 place-items-center rounded-full bg-teal/18 text-teal-ink">
                          <Check className="size-2.5" />
                        </span>
                        <span className="text-[0.85rem] leading-snug text-foreground/85">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={engine.href}
                    className="group mt-auto inline-flex items-center gap-1.5 pt-6 text-[0.86rem] font-semibold text-brand-ink transition-colors hover:text-foreground"
                  >
                    {engine.cta}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
