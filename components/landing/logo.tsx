import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span className="clay-mint grid size-9 shrink-0 place-items-center rounded-[0.85rem]">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="size-[19px]"
        >
          <rect x="4.5" y="14" width="3.6" height="5.5" rx="1.4" fill="currentColor" opacity="0.55" />
          <rect x="10.2" y="9.8" width="3.6" height="9.7" rx="1.4" fill="currentColor" opacity="0.8" />
          <rect x="15.9" y="4.5" width="3.6" height="15" rx="1.4" fill="currentColor" />
        </svg>
      </span>
      <span className="font-display text-[1.05rem] font-semibold tracking-[-0.02em]">
        mesoflix<span className="text-mint">labs</span>
      </span>
    </span>
  )
}
