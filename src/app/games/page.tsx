'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { GameShowcaseCard } from '@/components/game/game-showcase-card'
import { SectionHeading } from '@/components/ui/section-heading'
import { StaggerReveal, StaggerChild, ScrollReveal } from '@/components/motion/scroll-reveal'
import { games } from '@/data/games'
import { ArrowUpDown } from 'lucide-react'

export default function GamesPage() {
  const [sort, setSort] = useState<'newest' | 'popular' | 'alpha'>('popular')

  const sorted = [...games].sort((a, b) => {
    if (sort === 'popular') return b.rating - a.rating
    if (sort === 'alpha') return a.title.localeCompare(b.title)
    return 0
  })

  return (
    <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="relative">
      <ScrollReveal variant="clip">
        <SectionHeading
          eyebrow="Catalog"
          title="Our games"
          description="Explore our collection of Android games. Each title is crafted with care for the best mobile experience."
        />
      </ScrollReveal>

      <div className="clay-pill relative z-0 mt-8 inline-flex items-center gap-1 bg-card p-1.5">
        {(
          [
            { id: 'popular', label: 'Popular', icon: true },
            { id: 'alpha', label: 'A-Z', icon: false },
          ] as const
        ).map((tab) => {
          const active = sort === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSort(tab.id)}
              aria-pressed={active}
              className={
                active
                  ? 'relative isolate inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-on-primary transition-colors'
                  : 'relative isolate inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground'
              }
            >
              {active && (
                <motion.span
                  layoutId="games-sort-pill"
                  className="clay-btn-primary absolute inset-0 z-0 rounded-full bg-primary"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              <span className="relative z-10 inline-flex items-center gap-1.5">
                {tab.icon && <ArrowUpDown className="h-3.5 w-3.5" />}
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>

      {games.length === 0 ? (
        <div className="mt-16 py-20 text-center">
          <div className="mb-4 font-heading text-6xl font-bold opacity-30">🎮</div>
          <h2 className="font-heading text-xl font-semibold">No games published yet</h2>
          <p className="mt-1 text-muted-foreground">Check back soon for new releases!</p>
        </div>
      ) : (
        <StaggerReveal key={sort} className="mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-2">
          {sorted.map((game, i) => (
            <StaggerChild key={game.id}>
              <GameShowcaseCard game={game} index={i} />
            </StaggerChild>
          ))}
        </StaggerReveal>
      )}
      </div>
    </div>
  )
}
