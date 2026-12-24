import { Plus } from 'lucide-react'
import type { Faq } from '@/lib/faqs'
import { cn } from '@/lib/utils'

export function FaqList({ items, className }: { items: Faq[]; className?: string }) {
  return (
    <div className={cn('grid gap-2.5', className)}>
      {items.map((item) => (
        <details
          key={item.q}
          className="clay-soft group rounded-2xl px-5 transition-colors open:bg-foreground/[0.02] hover:bg-foreground/[0.025]"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[0.95rem] leading-snug font-medium text-foreground [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="clay-chip grid size-7 shrink-0 place-items-center rounded-full text-brand-ink transition-transform duration-300 group-open:rotate-45">
              <Plus className="size-3.5" />
            </span>
          </summary>
          <p className="max-w-2xl pr-8 pb-5 text-[0.88rem] leading-relaxed text-muted-foreground">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  )
}
