import {
  ChartColumn,
  CircleCheck,
  Clock,
  Folder,
  Image as ImageIcon,
  Lightbulb,
  LockKeyhole,
  MapPin,
  Megaphone,
  MessageSquareText,
  Monitor,
  NotebookPen,
  Palette,
  PenLine,
  Rocket,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  Target,
  Wallet,
  type LucideIcon,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const ICONS: Record<string, LucideIcon> = {
  wallet: Wallet,
  lock: LockKeyhole,
  settings: Settings,
  shield: ShieldCheck,
  mobile: Smartphone,
  clock: Clock,
  picture: ImageIcon,
  computer: Monitor,
  zoom: Search,
  megaphone: Megaphone,
  pencil: PenLine,
  notebook: NotebookPen,
  chat: MessageSquareText,
  star: Star,
  folder: Folder,
  target: Target,
  mappin: MapPin,
  bulb: Lightbulb,
  palette: Palette,
  rocket: Rocket,
  tick: CircleCheck,
  chart: ChartColumn,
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
  const Icon = ICONS[name] ?? Sparkles

  return (
    <span
      className={cn(
        'clay-icon-well grid size-12 shrink-0 place-items-center rounded-[1.15rem] text-brand-ink',
        className,
      )}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <Icon className={cn('size-[1.35rem]', iconClassName)} strokeWidth={2} />
    </span>
  )
}
