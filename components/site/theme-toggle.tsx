'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'

export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const isDark = mounted && resolvedTheme === 'dark'
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'clay-well relative inline-flex h-10 w-[4.25rem] shrink-0 cursor-pointer items-center rounded-full p-1',
        className,
      )}
    >
      <Sun
        aria-hidden
        className={cn(
          'absolute left-3 size-4 transition-opacity duration-300',
          isDark ? 'text-muted-foreground opacity-70' : 'opacity-0',
        )}
      />
      <Moon
        aria-hidden
        className={cn(
          'absolute right-3 size-4 transition-opacity duration-300',
          isDark ? 'opacity-0' : 'text-muted-foreground opacity-70',
        )}
      />
      <span
        aria-hidden
        className={cn(
          'clay-cta relative grid size-8 place-items-center rounded-full transition-transform duration-300 ease-out',
          isDark ? 'translate-x-[1.75rem]' : 'translate-x-0',
        )}
      >
        <Sun
          className={cn(
            'absolute size-4 transition-all duration-300',
            isDark ? 'scale-50 opacity-0' : 'scale-100 opacity-100',
          )}
        />
        <Moon
          className={cn(
            'absolute size-4 transition-all duration-300',
            isDark ? 'scale-100 opacity-100' : 'scale-50 opacity-0',
          )}
        />
      </span>
    </button>
  )
}
