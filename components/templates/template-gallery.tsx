'use client'

import { useState } from 'react'
import { Reveal } from '@/components/site/reveal'
import {
  FeaturedTemplateCard,
  TemplateCard,
} from '@/components/templates/template-card'
import {
  TEMPLATE_CATEGORIES,
  TEMPLATES,
  type TemplateCategory,
} from '@/lib/templates'
import { cn } from '@/lib/utils'

export function TemplateGallery() {
  const [category, setCategory] = useState<'All' | TemplateCategory>('All')

  const visible = TEMPLATES.filter(
    (template) => category === 'All' || template.category === category,
  )
  const featured = category === 'All' ? TEMPLATES.find((template) => template.featured) : undefined
  const rest = visible.filter((template) => template.slug !== featured?.slug)

  return (
    <div>
      <div
        role="group"
        aria-label="Filter templates by category"
        className="flex flex-wrap items-center gap-2"
      >
        {TEMPLATE_CATEGORIES.map((option) => {
          const active = category === option
          return (
            <button
              key={option}
              type="button"
              aria-pressed={active}
              onClick={() => setCategory(option)}
              className={cn(
                'cursor-pointer rounded-full px-4 py-2 text-[0.8rem] font-semibold transition-all duration-300',
                active ? 'clay-cta' : 'clay-chip text-foreground/80 hover:text-foreground',
              )}
            >
              {option}
            </button>
          )
        })}
      </div>

      {featured ? (
        <Reveal className="mt-7">
          <FeaturedTemplateCard template={featured} />
        </Reveal>
      ) : null}

      <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((template, index) => (
          <Reveal key={template.slug} delay={index * 70} className="h-full">
            <TemplateCard template={template} />
          </Reveal>
        ))}
      </div>

      {rest.length === 0 ? (
        <p className="clay-soft mt-6 rounded-2xl px-5 py-6 text-center text-[0.9rem] text-muted-foreground">
          More templates in this category are on the way. Join early access to hear first.
        </p>
      ) : null}
    </div>
  )
}
