'use client'

import { useEffect, useState, type KeyboardEvent } from 'react'
import { ArrowUpRight, Check, Globe, LayoutTemplate, Megaphone, Search } from 'lucide-react'
import { cn } from '@/lib/utils'

const ROTATE_MS = 6500

const TABS = [
  { id: 'studio', label: 'Studio', icon: LayoutTemplate },
  { id: 'seo', label: 'SEO', icon: Search },
  { id: 'ads', label: 'Ads', icon: Megaphone },
] as const

type TabId = (typeof TABS)[number]['id']

const SECTION_BLOCKS = [
  { label: 'Hero', meta: 'Text · Image · CTA' },
  { label: 'Services', meta: '3 cards' },
  { label: 'Results', meta: 'Stats strip' },
  { label: 'Testimonials', meta: '4 quotes' },
  { label: 'Lead form', meta: 'Name · Email' },
]

const KEYWORDS = [
  { term: 'trading mentorship', position: 3, delta: '+2' },
  { term: 'forex coach nairobi', position: 7, delta: '+5' },
  { term: 'crypto course', position: 12, delta: '-1' },
]

const LEDGER = [
  { label: 'Wallet deposit', value: 'KSh 20,000', tone: 'mint' as const },
  { label: 'Platform fee', value: '−KSh 400', tone: 'muted' as const },
  { label: 'Campaign spend', value: '−KSh 3,120', tone: 'amber' as const },
]

export function Console() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const active = TABS[index]

  useEffect(() => {
    if (paused) return
    const timer = window.setTimeout(() => {
      setIndex((value) => (value + 1) % TABS.length)
    }, ROTATE_MS)
    return () => window.clearTimeout(timer)
  }, [paused, index])

  const onTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
    event.preventDefault()
    const direction = event.key === 'ArrowRight' ? 1 : -1
    const next = (index + direction + TABS.length) % TABS.length
    setIndex(next)
    const button = event.currentTarget.querySelector<HTMLButtonElement>(
      `[data-tab="${TABS[next].id}"]`,
    )
    button?.focus()
  }

  return (
    <div
      className="glass grain relative overflow-hidden rounded-[1.75rem] p-1.5 sm:rounded-[2.25rem] sm:p-2"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <span
        aria-hidden
        className="sweep pointer-events-none absolute -top-28 left-1/2 h-56 w-[64%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,233,198,0.32),transparent)] blur-2xl"
      />

      <div className="relative overflow-hidden rounded-[1.4rem] bg-[#060b10]/80 sm:rounded-[1.85rem]">
        {/* browser chrome */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-3 py-2.5 sm:px-4">
          <div className="flex items-center gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/[0.07]" />
          </div>
          <div className="glass-low flex min-w-0 flex-1 items-center gap-1.5 rounded-full px-3 py-1.5">
            <Globe className="size-3 shrink-0 text-mint" />
            <span className="truncate text-[0.68rem] text-muted-foreground">
              app.mesoflixlabs.com<span className="text-foreground/70">/dashboard</span>
            </span>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="text-[0.66rem] text-muted-foreground">Aurora Agency</span>
            <span className="clay-chip grid size-7 place-items-center rounded-full text-[0.6rem] font-semibold">
              AO
            </span>
          </div>
        </div>

        {/* tabs */}
        <div className="flex items-center justify-between gap-3 px-3 pt-3 sm:px-4">
          <div
            role="tablist"
            aria-label="Product modules"
            onKeyDown={onTabKeyDown}
            className="relative flex items-center gap-1 rounded-full p-1"
          >
            {TABS.map((tab, tabIndex) => {
              const Icon = tab.icon
              const selected = tabIndex === index
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={`console-tab-${tab.id}`}
                  data-tab={tab.id}
                  aria-selected={selected}
                  aria-controls={`console-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(tabIndex)}
                  className={cn(
                    'relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[0.78rem] font-medium transition-all duration-300 focus-visible:ring-2 focus-visible:ring-mint/60 focus-visible:outline-none sm:px-4',
                    selected
                      ? 'clay-ink text-foreground'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  <Icon className={cn('size-3.5', selected && 'text-mint')} />
                  {tab.label}
                </button>
              )
            })}
          </div>

          <span className="hidden items-center gap-1.5 text-[0.68rem] text-muted-foreground sm:flex">
            <span className="blink size-1.5 rounded-full bg-mint" />
            Live workspace
          </span>
        </div>

        {/* progress */}
        <div className="mx-3 mt-2 overflow-hidden rounded-full bg-white/[0.06] sm:mx-4">
          <span
            key={`${active.id}-${index}`}
            style={{ ['--rotate-ms' as string]: `${ROTATE_MS}ms` }}
            className={cn(
              'tab-progress block h-[2px] rounded-full bg-gradient-to-r from-mint via-mint to-amber',
              paused && '[animation-play-state:paused]',
            )}
          />
        </div>

        {/* panels */}
        <div className="relative grid px-3 pt-3 pb-3 sm:px-4 sm:pb-4">
          {TABS.map((tab) => {
            const selected = tab.id === active.id
            return (
              <div
                key={tab.id}
                role="tabpanel"
                id={`console-panel-${tab.id}`}
                aria-labelledby={`console-tab-${tab.id}`}
                className={cn(
                  'col-start-1 row-start-1 transition-all duration-500 ease-out',
                  selected
                    ? 'visible translate-y-0 opacity-100'
                    : 'invisible translate-y-2 opacity-0',
                )}
              >
                {tab.id === 'studio' && <StudioPanel />}
                {tab.id === 'seo' && <SeoPanel active={selected} />}
                {tab.id === 'ads' && <AdsPanel />}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function StudioPanel() {
  return (
    <div className="grid gap-2.5 md:grid-cols-[10.5rem_1fr]">
      <div className="glass-low rounded-2xl p-2">
        <p className="px-1.5 pt-1 pb-2 text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
          Page sections
        </p>
        <ul className="grid gap-1">
          {SECTION_BLOCKS.map((block, blockIndex) => (
            <li
              key={block.label}
              className={cn(
                'flex items-center gap-2 rounded-xl px-2 py-2 transition-colors',
                blockIndex === 0
                  ? 'bg-white/[0.08] text-foreground'
                  : 'text-muted-foreground',
              )}
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-md bg-mint/15 text-[0.55rem] font-semibold text-mint">
                {blockIndex + 1}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[0.72rem] font-medium">{block.label}</span>
                <span className="block truncate text-[0.6rem] text-muted-foreground/70">
                  {block.meta}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="glass-low relative overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2">
          <span className="truncate text-[0.64rem] text-muted-foreground">
            aurora-agency.mesoflixlabs.com
          </span>
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-white/[0.05] p-0.5">
            <span className="rounded-full bg-white/[0.1] px-2 py-0.5 text-[0.6rem] text-foreground">
              Desktop
            </span>
            <span className="px-2 py-0.5 text-[0.6rem] text-muted-foreground">Mobile</span>
          </div>
        </div>

        <div className="relative p-3.5">
          <p className="text-[0.58rem] font-medium tracking-[0.22em] text-amber uppercase">
            Marketing studio
          </p>
          <p className="font-display mt-2 max-w-[16rem] text-[1.05rem] leading-[1.12] font-semibold tracking-[-0.02em] text-foreground">
            We make ambitious brands impossible to ignore.
          </p>
          <div className="mt-3 flex items-center gap-1.5">
            <span className="clay-amber rounded-full px-2.5 py-1 text-[0.62rem] font-semibold">
              Book a strategy call
            </span>
            <span className="rounded-full border border-white/10 px-2.5 py-1 text-[0.62rem] text-foreground/80">
              See the work
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-1.5">
            {[
              { title: 'Brand strategy', note: 'Positioning' },
              { title: 'Paid growth', note: 'Meta · Google' },
              { title: 'Content engine', note: 'Always on' },
            ].map((card) => (
              <div key={card.title} className="glass-mid rounded-xl p-2">
                <span className="block h-1 w-5 rounded-full bg-mint/60" />
                <span className="mt-2 block text-[0.63rem] leading-tight font-medium text-foreground">
                  {card.title}
                </span>
                <span className="mt-0.5 block text-[0.56rem] text-muted-foreground">
                  {card.note}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3.5 flex items-center gap-2 text-[0.62rem] text-muted-foreground">
            <span className="grid size-4 place-items-center rounded-full bg-mint/20 text-mint">
              <Check className="size-2.5" />
            </span>
            Published 2 min ago · 1 page updated
          </div>
        </div>
      </div>
    </div>
  )
}

function SeoPanel({ active }: { active: boolean }) {
  const bars = [38, 52, 44, 66, 58, 78, 71, 92]
  const circumference = 2 * Math.PI * 32
  const score = 86

  return (
    <div className="grid gap-2.5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
      <div className="glass-low grid gap-3 rounded-2xl p-3">
        <div className="flex items-center gap-3">
          <div className="relative grid size-[5.25rem] shrink-0 place-items-center">
            <svg viewBox="0 0 80 80" className="absolute inset-0 -rotate-90" aria-hidden>
              <circle cx="40" cy="40" r="32" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="7" />
              <circle
                cx="40"
                cy="40"
                r="32"
                fill="none"
                stroke="url(#seo-ring)"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - score / 100)}
              />
              <defs>
                <linearGradient id="seo-ring" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#9df9e4" />
                  <stop offset="100%" stopColor="#4fe9c6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="text-center">
              <span className="font-display block text-[1.35rem] leading-none font-semibold">
                {score}
              </span>
              <span className="text-[0.56rem] text-muted-foreground">/ 100</span>
            </div>
          </div>
          <div>
            <p className="text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Technical health
            </p>
            <p className="mt-1 text-[0.74rem] leading-snug text-foreground">
              Crawl finished
              <span className="block text-[0.68rem] text-muted-foreground">
                24 pages · 41 checks
              </span>
            </p>
          </div>
        </div>

        <ul className="grid gap-1.5">
          {[
            { label: 'Missing meta description', count: 2, tone: 'amber' },
            { label: 'Broken internal link', count: 1, tone: 'amber' },
            { label: 'Duplicate titles', count: 0, tone: 'mint' },
          ].map((issue) => (
            <li
              key={issue.label}
              className="flex items-center justify-between gap-2 rounded-xl bg-white/[0.03] px-2.5 py-1.5"
            >
              <span className="truncate text-[0.68rem] text-foreground/85">{issue.label}</span>
              <span
                className={cn(
                  'shrink-0 rounded-full px-2 py-0.5 text-[0.6rem] font-semibold',
                  issue.count === 0
                    ? 'bg-mint/15 text-mint'
                    : 'bg-amber/15 text-amber',
                )}
              >
                {issue.count === 0 ? 'Clear' : issue.count}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="glass-low grid gap-3 rounded-2xl p-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Search performance
            </p>
            <p className="mt-1 text-[0.72rem] text-muted-foreground">
              Impressions · last 28 days
            </p>
          </div>
          <span className="clay-chip rounded-full px-2.5 py-1 text-[0.62rem] font-semibold text-mint">
            +34%
          </span>
        </div>

        <div className="flex h-[4.5rem] items-end gap-1.5" aria-hidden>
          {bars.map((value, barIndex) => (
            <span
              key={barIndex}
              className={cn(
                'bar flex-1 rounded-t-[4px] bg-gradient-to-t from-mint/25 to-mint/80',
                !active && '[animation-play-state:paused]',
              )}
              style={{
                height: `${value}%`,
                animationDelay: `${barIndex * 55}ms`,
              }}
            />
          ))}
        </div>

        <ul className="grid gap-1">
          {KEYWORDS.map((keyword) => (
            <li
              key={keyword.term}
              className="flex items-center justify-between gap-2 border-t border-white/[0.05] pt-1.5 text-[0.68rem]"
            >
              <span className="flex min-w-0 items-center gap-1.5 text-foreground/85">
                <Search className="size-3 shrink-0 text-muted-foreground" />
                <span className="truncate">{keyword.term}</span>
              </span>
              <span className="flex shrink-0 items-center gap-1.5">
                <span className="text-muted-foreground">#{keyword.position}</span>
                <span
                  className={cn(
                    'text-[0.62rem] font-semibold',
                    keyword.delta.startsWith('-') ? 'text-amber' : 'text-mint',
                  )}
                >
                  {keyword.delta}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function AdsPanel() {
  return (
    <div className="grid gap-2.5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="glass-low grid gap-3 rounded-2xl p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Campaign
            </p>
            <p className="mt-1 truncate text-[0.8rem] font-medium text-foreground">
              Top-up course · Kenya
            </p>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 text-[0.62rem] font-semibold text-amber">
            <span className="size-1.5 rounded-full bg-amber" />
            Compliance review
          </span>
        </div>

        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {[
            { label: 'Impressions', value: '128k' },
            { label: 'Clicks', value: '3.2k' },
            { label: 'CTR', value: '2.5%' },
            { label: 'Spend', value: 'KSh 3.1k' },
          ].map((metric) => (
            <div key={metric.label} className="rounded-xl bg-white/[0.04] px-2.5 py-2">
              <span className="block text-[0.58rem] text-muted-foreground">{metric.label}</span>
              <span className="font-display mt-0.5 block text-[0.92rem] leading-none font-semibold">
                {metric.value}
              </span>
            </div>
          ))}
        </div>

        <div>
          <div className="flex items-center justify-between text-[0.62rem] text-muted-foreground">
            <span>Daily budget</span>
            <span className="text-foreground/80">KSh 1,500 of KSh 2,000</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
            <span className="block h-full w-[75%] rounded-full bg-gradient-to-r from-amber/70 to-amber" />
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-white/[0.03] px-2.5 py-2 text-[0.64rem] text-muted-foreground">
          <Megaphone className="size-3.5 shrink-0 text-mint" />
          Creative approved in 2 sizes · 300×250, 728×90
        </div>
      </div>

      <div className="grid gap-2.5">
        <div className="glass-low grid gap-2 rounded-2xl p-3">
          <div className="flex items-center justify-between">
            <p className="text-[0.6rem] font-medium tracking-[0.18em] text-muted-foreground uppercase">
              Ad wallet
            </p>
            <span className="text-[0.6rem] text-mint">Immutable ledger</span>
          </div>
          <ul className="grid gap-1">
            {LEDGER.map((entry) => (
              <li
                key={entry.label}
                className="flex items-center justify-between gap-2 text-[0.68rem]"
              >
                <span className="text-muted-foreground">{entry.label}</span>
                <span
                  className={cn(
                    'tabular-nums',
                    entry.tone === 'mint' && 'text-mint',
                    entry.tone === 'amber' && 'text-amber',
                    entry.tone === 'muted' && 'text-foreground/70',
                  )}
                >
                  {entry.value}
                </span>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 text-[0.68rem]">
            <span className="text-muted-foreground">Available balance</span>
            <span className="font-semibold text-foreground">KSh 16,480</span>
          </div>
        </div>

        <div className="clay-amber relative flex aspect-[728/90] items-center justify-between gap-2 overflow-hidden rounded-xl px-3 py-2">
          <span className="text-[0.7rem] leading-tight font-semibold">
            Learn to trade with evidence, not hype.
          </span>
          <span className="flex shrink-0 items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-[0.58rem] font-semibold text-white">
            Start here
            <ArrowUpRight className="size-2.5" />
          </span>
        </div>
      </div>
    </div>
  )
}
