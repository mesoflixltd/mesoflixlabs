import Image from 'next/image'
import Link from 'next/link'
import { ArrowDownRight, ArrowUpRight, Check } from 'lucide-react'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

const PROOF = ['No code required', 'Your own domain', 'Cancel anytime']

export function HomeHero() {
  return (
    <section className="relative overflow-x-clip pt-28 pb-8 sm:pt-36 sm:pb-12">
      <div className={CONTAINER}>
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div className="flex flex-col items-start">
            <p className="clay-chip rise inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[0.74rem] text-foreground/85 sm:text-[0.78rem]">
              <span className="clay-cta rounded-full px-2.5 py-1 text-[0.64rem] font-bold">
                Early access
              </span>
              Founding seats are open
              <span className="relative grid size-2 place-items-center">
                <span className="pulse-dot absolute size-2 rounded-full bg-primary" />
              </span>
            </p>

            <h1
              className="rise font-display mt-7 text-[3.1rem] leading-[0.9] font-semibold tracking-[-0.05em] text-balance sm:text-[4.4rem] lg:text-[4.9rem]"
              style={{ animationDelay: '80ms' }}
            >
              Build. Rank.
              <span className="block text-ember">Promote.</span>
            </h1>

            <p
              className="rise font-display mt-6 max-w-xl text-[1.2rem] leading-snug font-medium tracking-[-0.015em] text-foreground/90 text-balance sm:text-[1.45rem]"
              style={{ animationDelay: '150ms' }}
            >
              Grow your digital business from one calm, powerful platform.
            </p>

            <p
              className="rise mt-4 max-w-xl text-[0.96rem] leading-relaxed text-muted-foreground text-pretty sm:text-[1.02rem]"
              style={{ animationDelay: '210ms' }}
            >
              MesoflixLabs is the studio, the SEO engine and the ad desk your business
              needs — one subscription, one dashboard, zero agencies.
            </p>

            <div
              className="rise mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
              style={{ animationDelay: '280ms' }}
            >
              <Link href="/early-access" className={btnPrimary}>
                Claim early access
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link href="#engines" className={btnSecondary}>
                See the three engines
                <ArrowDownRight className="size-4 text-brand-ink" />
              </Link>
            </div>

            <ul
              className="rise mt-7 flex flex-wrap items-center gap-x-5 gap-y-2"
              style={{ animationDelay: '340ms' }}
            >
              {PROOF.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-1.5 text-[0.8rem] text-muted-foreground"
                >
                  <span className="grid size-4 place-items-center rounded-full bg-teal/18 text-teal-ink">
                    <Check className="size-2.5" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="rise relative mx-auto w-full max-w-[31rem] lg:max-w-none"
            style={{ animationDelay: '360ms' }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-8 -z-10 rounded-[3rem] blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 60% 35%, color-mix(in oklab, var(--primary) 24%, transparent), transparent 68%)',
              }}
            />

            <figure className="clay relative rotate-[1.4deg] rounded-[2.5rem] p-2">
              <div className="clay-art overflow-hidden rounded-[2rem]">
                <Image
                  src="/images/hero-clay.png"
                  alt="Clay illustration of a website window, rocket, megaphone, magnifying glass and target"
                  width={1152}
                  height={864}
                  priority
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </figure>

            <div className="clay-chip float-soft absolute -top-5 left-1 hidden items-center gap-2.5 rounded-2xl px-3 py-2.5 sm:flex">
              <span className="grid size-7 place-items-center rounded-full bg-teal/20 text-teal-ink">
                <Check className="size-3.5" />
              </span>
              <span>
                <span className="block text-[0.72rem] leading-tight font-semibold">
                  Published · v14
                </span>
                <span className="block text-[0.62rem] text-muted-foreground">
                  aurora.mesoflixlabs.com
                </span>
              </span>
            </div>

            <div className="clay-chip float-soft absolute -bottom-6 left-3 hidden items-center gap-2.5 rounded-2xl px-3 py-2.5 sm:flex [animation-delay:1.4s]">
              <span className="clay-chip grid size-7 place-items-center rounded-full text-brand-ink">
                <ArrowUpRight className="size-3.5" />
              </span>
              <span>
                <span className="block text-[0.72rem] leading-tight font-semibold">
                  SEO health 86 / 100
                </span>
                <span className="block text-[0.62rem] text-muted-foreground">
                  Impressions +34% this month
                </span>
              </span>
            </div>

            <div className="clay-chip float-soft absolute top-1/2 -right-4 hidden -translate-y-4 items-center gap-2.5 rounded-2xl px-3 py-2.5 lg:flex [animation-delay:2.6s]">
              <span className="size-2 rounded-full bg-gold" />
              <span>
                <span className="block text-[0.72rem] leading-tight font-semibold">
                  Campaign approved
                </span>
                <span className="block text-[0.62rem] text-muted-foreground">
                  Creatives rendered in 3 sizes
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
