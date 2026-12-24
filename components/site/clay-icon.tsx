import Image from 'next/image'
import { cn } from '@/lib/utils'

const ICON_NAMES: Record<string, string> = {
  picture: 'camera',
}

export function ClayIcon({
  name,
  label,
  className,
  iconClassName,
}: {
  name: string
  label?: string
  className?: string
  iconClassName?: string
}) {
  return (
    <span
      className={cn(
        'clay-icon-well grid size-12 shrink-0 place-items-center rounded-[1.15rem]',
        className,
      )}
    >
      <Image
        src={`/icons/clay/${ICON_NAMES[name] ?? name}.webp`}
        alt={label ?? ''}
        width={36}
        height={36}
        className={cn('size-9 object-contain drop-shadow-[0_2px_2px_rgba(90,45,10,0.22)]', iconClassName)}
      />
    </span>
  )
}
