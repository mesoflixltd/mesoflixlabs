'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Logo } from '@/components/landing/logo'
import { cn } from '@/lib/utils'

const LINKS = [
  { href: '#studio', label: 'Studio' },
  { href: '#seo', label: 'SEO' },
  { href: '#ads', label: 'Ads' },
  { href: '#templates', label: 'Templates' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={cn(
          'relative mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-[1.4rem] px-3 py-2.5 transition-all duration-500 sm:rounded-full sm:px-4',
          scrolled ? 'glass-nav' : 'glass-low border-white/[0.04] backdrop-blur-md',
        )}
      >
        <a
          href="#top"
          className="rounded-full px-1.5 py-1 outline-none focus-visible:ring-2 focus-visible:ring-mint/60"
          aria-label="MesoflixLabs home"
        >
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[0.86rem] text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#early-access"
            className="clay-mint group hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-[0.84rem] font-semibold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:inline-flex"
          >
            Get early access
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid size-10 place-items-center rounded-full text-foreground transition-colors hover:bg-white/[0.07] focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>

        <div
          id="mobile-nav"
          data-open={open}
          className={cn(
            'glass-menu absolute inset-x-0 top-[calc(100%+0.6rem)] origin-top rounded-3xl p-3 transition-all duration-300 lg:hidden',
            open
              ? 'pointer-events-auto scale-100 opacity-100'
              : 'pointer-events-none -translate-y-2 scale-[0.98] opacity-0',
          )}
        >
          <nav aria-label="Mobile">
            <ul className="grid gap-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-2xl px-4 py-3 text-[0.95rem] text-foreground/90 transition-colors hover:bg-white/[0.06]"
                  >
                    {link.label}
                    <ArrowUpRight className="size-4 text-muted-foreground" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#early-access"
            onClick={() => setOpen(false)}
            className="clay-mint mt-2 flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold"
          >
            Get early access
            <ArrowUpRight className="size-4" />
          </a>
        </div>
      </div>
    </header>
  )
}
