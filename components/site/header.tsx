'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from '@/components/site/logo'
import { ThemeToggle } from '@/components/site/theme-toggle'
import { FOOTER_GROUPS, NAV_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

const MENU_GROUPS = [
  { title: 'Platform', links: FOOTER_GROUPS[0].links },
  { title: 'Company', links: FOOTER_GROUPS[1].links },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          'clay-nav relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[1.5rem] px-3 transition-all duration-300 sm:rounded-full sm:px-4',
          scrolled ? 'py-2' : 'py-2.5',
        )}
      >
        <Link
          href="/"
          aria-label="MesoflixLabs home"
          className="shrink-0 rounded-full px-1 py-0.5"
        >
          <Logo />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-full px-3.5 py-2 text-[0.85rem] font-medium transition-colors',
                    isActive(link.href)
                      ? 'clay-chip text-foreground'
                      : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="scale-[0.92] sm:scale-100" />

          <Link
            href="/early-access"
            className="clay-cta group hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-[0.84rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            Get early access
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-foreground/6 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>

        <div
          id="mobile-nav"
          data-open={open}
          className={cn(
            'clay-menu absolute inset-x-0 top-[calc(100%+0.6rem)] max-h-[calc(100dvh-7rem)] origin-top overflow-y-auto rounded-[1.75rem] p-3 transition-all duration-300 lg:hidden',
            open
              ? 'pointer-events-auto scale-100 opacity-100'
              : 'pointer-events-none -translate-y-2 scale-[0.98] opacity-0',
          )}
        >
          <nav aria-label="Mobile" className="grid gap-4">
            {MENU_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-2 pb-1 text-[0.62rem] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
                  {group.title}
                </p>
                <ul className="grid gap-0.5 sm:grid-cols-2">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        aria-current={isActive(link.href) ? 'page' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-[0.94rem] transition-colors',
                          isActive(link.href)
                            ? 'clay-soft text-foreground'
                            : 'text-foreground/85 hover:bg-foreground/5',
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="size-4 text-muted-foreground" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <Link
            href="/early-access"
            onClick={() => setOpen(false)}
            className="clay-cta mt-3 flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold"
          >
            Get early access
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </header>
  )
}
