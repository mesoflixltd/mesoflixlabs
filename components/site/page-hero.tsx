import type { ReactNode } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'
import { CONTAINER } from '@/lib/site'
import { chip } from '@/lib/ui'

type PageHeroProps = {
  eyebrow: string
  title: ReactNode
  description: ReactNode
  actions?: ReactNode
  art?: { src: string; alt: string; width: number; height: number }
  aside?: ReactNode
  tone?: 'brand' | 'teal'
}

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  art,
  aside,
  tone = 'brand',
}: PageHeroProps) {
  return (
    <section className="relative overflow-x-clip pt-28 pb-10 sm:pt-36 sm:pb-14">
      <div className={CONTAINER}>
        <div
          className={cn(
            'grid items-center gap-10',
            art && 'lg:grid-cols-[1.04fr_0.96fr] lg:gap-14',
          )}
        >
          <div className={cn(!art && 'mx-auto max-w-3xl text-center')}>
            <p className={chip}>
              <span
                className={cn(
                  'pulse-dot size-1.5 rounded-full',
                  tone === 'teal' ? 'bg-teal' : 'bg-primary',
                )}
              />
              {eyebrow}
            </p>

            <h1 className="rise font-display mt-6 text-[2.55rem] leading-[0.95] font-semibold tracking-[-0.045em] text-balance sm:text-[3.4rem] lg:text-[3.9rem]">
              {title}
            </h1>

            <div
              className={cn(
                'mt-5 max-w-xl text-[1rem] leading-relaxed text-muted-foreground text-pretty sm:text-[1.05rem]',
                !art && 'mx-auto',
              )}
            >
              {description}
            </div>

            {actions ? (
              <div
                className={cn(
                  'mt-8 flex flex-col gap-3 sm:flex-row',
                  !art && 'mx-auto max-w-md justify-center',
                )}
              >
                {actions}
              </div>
            ) : null}

            {aside ? <div className="mt-7">{aside}</div> : null}
          </div>

          {art ? (
            <figure className="clay relative rounded-[2rem] p-2 sm:rounded-[2.4rem]">
              <div className="clay-art aspect-[16/10] overflow-hidden rounded-[1.55rem] sm:aspect-auto sm:rounded-[1.95rem]">
                <Image
                  src={art.src}
                  alt={art.alt}
                  width={art.width}
                  height={art.height}
                  priority
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="h-full w-full object-contain sm:h-auto sm:object-cover"
                />
              </div>
            </figure>
          ) : null}
        </div>
      </div>
    </section>
  )
}
