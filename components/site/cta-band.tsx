import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Check } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import { CONTAINER } from '@/lib/site'
import { btnPrimary, btnSecondary } from '@/lib/ui'

const PERKS = ['Early-access pricing', 'First pick of templates', 'A direct line to the team']

type CtaBandProps = {
  eyebrow?: string
  title?: ReactNode
  body?: string
  art?: { src: string; alt: string; width: number; height: number }
}

export function CtaBand({
  eyebrow = 'Founding seats open',
  title,
  body = 'We are onboarding a first group of entrepreneurs. Leave your email and we will send an invite the moment your workspace is ready.',
  art = {
    src: '/images/rocket-3d.png',
    alt: 'Clay rocket lifting off, illustration for getting started early',
    width: 864,
    height: 1152,
  },
}: CtaBandProps) {
  return (
    <section className="relative py-12 sm:py-18">
      <div className={CONTAINER}>
        <Reveal>
          <div className="clay relative overflow-hidden rounded-[2.4rem] p-6 sm:p-10 lg:p-12">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-28 left-1/4 h-64 w-[60%] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(closest-side, color-mix(in oklab, var(--primary) 32%, transparent), transparent)',
              }}
            />

            <div className="relative grid items-center gap-9 lg:grid-cols-[1.08fr_0.92fr]">
              <div>
                <p className="clay-chip inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.72rem] text-foreground/85">
                  <span className="pulse-dot size-1.5 rounded-full bg-primary" />
                  {eyebrow}
                </p>

                <h2 className="font-display mt-5 text-[2.05rem] leading-[0.98] font-semibold tracking-[-0.04em] text-balance sm:text-[2.85rem]">
                  {title ?? (
                    <>
                      Get in before the <span className="text-ember">doors open.</span>
                    </>
                  )}
                </h2>

                <p className="mt-4 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground text-pretty">
                  {body}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link href="/early-access" className={btnPrimary}>
                    Claim early access
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link href="/contact" className={btnSecondary}>
                    Talk to us
                  </Link>
                </div>

                <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                  {PERKS.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-center gap-1.5 text-[0.8rem] text-foreground/80"
                    >
                      <span className="grid size-4 place-items-center rounded-full bg-primary/15 text-brand-ink">
                        <Check className="size-2.5" />
                      </span>
                      {perk}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="clay w-full max-w-[19rem] justify-self-center rounded-[2.1rem] p-2">
                <div className="clay-art overflow-hidden rounded-[1.7rem]">
                  <Image
                    src={art.src}
                    alt={art.alt}
                    width={art.width}
                    height={art.height}
                    sizes="(min-width: 1024px) 300px, 60vw"
                    className="h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
