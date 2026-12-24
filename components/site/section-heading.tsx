import type { ReactNode } from 'react'
import { Reveal } from '@/components/site/reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'brand' | 'teal'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'brand',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <p
        className={cn(
          'text-[0.66rem] font-semibold tracking-[0.24em] uppercase',
          tone === 'teal' ? 'text-teal-ink' : 'text-brand-ink',
        )}
      >
        {eyebrow}
      </p>
      <h2 className="font-display mt-3.5 text-[2rem] leading-[1] font-semibold tracking-[-0.04em] text-balance sm:text-[2.8rem]">
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-4 text-[0.97rem] leading-relaxed text-muted-foreground text-pretty',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  )
}
