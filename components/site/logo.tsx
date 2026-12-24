import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'clay-logo grid size-9 shrink-0 place-items-center rounded-[1.05rem]',
        className,
      )}
    >
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-[1.4rem]">
        <path
          d="M6.1 17.2V8.9c0-1.34 1.6-2 2.53-1.04L12 11.3l3.37-3.44c.93-.96 2.53-.3 2.53 1.04v8.3"
          stroke="currentColor"
          strokeWidth="2.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function Logo({
  className,
  markClassName,
}: {
  className?: string
  markClassName?: string
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className={markClassName} />
      <span className="font-display text-[1.06rem] leading-none font-semibold tracking-[-0.03em]">
        Mesoflix<span className="text-brand-ink">Labs</span>
      </span>
    </span>
  )
}
