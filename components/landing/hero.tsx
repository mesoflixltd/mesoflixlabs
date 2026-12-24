import { ArrowDownRight, ArrowUpRight, Check } from 'lucide-react'
import { Console } from '@/components/landing/console'

const PROOF = ['No code required', 'Your own domain', 'Cancel anytime']

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pt-28 pb-14 sm:pt-36 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          <a
            href="#early-access"
            className="clay-chip rise inline-flex items-center gap-2 rounded-full py-1.5 pr-3.5 pl-1.5 text-[0.74rem] text-foreground/85 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none sm:text-[0.78rem]"
          >
            <span className="clay-mint rounded-full px-2.5 py-1 text-[0.64rem] font-semibold">
              Phase 0
            </span>
            Founding labs are open
            <span className="relative grid size-2 place-items-center">
              <span className="pulse-dot absolute size-2 rounded-full bg-mint" />
            </span>
          </a>

          <h1
            className="rise font-display mt-7 max-w-4xl text-[3.05rem] leading-[0.92] font-semibold tracking-[-0.045em] text-balance sm:text-[4.4rem] lg:text-[5.6rem]"
            style={{ animationDelay: '80ms' }}
          >
            Build. Rank.
            <span className="block text-aurora">Promote.</span>
          </h1>

          <p
            className="rise font-display mt-6 max-w-2xl text-[1.15rem] leading-snug font-medium tracking-[-0.01em] text-foreground/90 text-balance sm:text-[1.5rem]"
            style={{ animationDelay: '160ms' }}
          >
            Grow your digital business from one calm, powerful platform.
          </p>

          <p
            className="rise mt-4 max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground text-pretty sm:text-base"
            style={{ animationDelay: '220ms' }}
          >
            MesoflixLabs is the studio, the SEO engine and the ad desk your business
            needs — one subscription, one dashboard, zero agencies.
          </p>

          <div
            className="rise mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            style={{ animationDelay: '300ms' }}
          >
            <a
              href="#early-access"
              className="clay-mint group inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:w-auto"
            >
              Claim early access
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#engines"
              className="glass-mid inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[0.92rem] font-medium text-foreground transition-colors hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none sm:w-auto"
            >
              Take the tour
              <ArrowDownRight className="size-4 text-mint" />
            </a>
          </div>

          <ul
            className="rise mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2"
            style={{ animationDelay: '360ms' }}
          >
            {PROOF.map((item) => (
              <li
                key={item}
                className="flex items-center gap-1.5 text-[0.78rem] text-muted-foreground"
              >
                <span className="grid size-4 place-items-center rounded-full bg-mint/15 text-mint">
                  <Check className="size-2.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rise relative mt-14 sm:mt-20" style={{ animationDelay: '440ms' }}>
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-10 -top-10 -bottom-10 -z-10 rounded-[3rem] bg-[radial-gradient(60%_50%_at_50%_40%,rgba(79,233,198,0.16),transparent_70%)] blur-2xl"
          />
          <Console />
        </div>
      </div>
    </section>
  )
}
