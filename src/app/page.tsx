'use client'

import Link from 'next/link'
import { ArrowRight, ChevronRight, Calendar, ExternalLink, LifeBuoy, MessageCircleMore, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameShowcaseCard } from '@/components/game/game-showcase-card'
import { ScrollReveal, StaggerReveal, StaggerChild } from '@/components/motion/scroll-reveal'
import { AnimatedCounter } from '@/components/motion/animated-counter'
import { SectionHeading } from '@/components/ui/section-heading'
import { StudioJourney } from '@/components/timeline'
import { games, getGameBySlug } from '@/data/games'
import { company } from '@/data/company'
import { newsArticles } from '@/data/news'
import { formatDate } from '@/lib/utils'

const featured = getGameBySlug('speed-memory') ?? games[0]

const statValues: Record<string, { n: number; decimals?: number; suffix?: string }> = {
  Downloads: { n: 100, suffix: '+' },
  Developer: { n: 1 },
  'Games Published': { n: 2 },
  'Avg. Rating': { n: 4.5, decimals: 1 },
}

const statTints = [
  'clay-tint-cobalt',
  'clay-tint-coral',
  'clay-tint-mint',
  'clay-tint-amber',
] as const

const valueTints = [
  'clay-tint-cobalt',
  'clay-tint-coral',
  'clay-tint-mint',
  'clay-tint-amber',
] as const

const supportTints = [
  'clay-tint-cobalt text-primary',
  'clay-tint-coral text-accent',
  'clay-tint-mint text-success',
] as const

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* ── 1. Claymorphic Hero (First Viewport) ── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy + Primary CTA */}
            <div className="lg:col-span-6">
              <div className="clay-pill inline-flex items-center gap-2 bg-card px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                Indie Android Studio · Mumbai
              </div>
              <h1 className="mt-6 font-heading text-[2.75rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                <span className="block text-foreground">Simple Mobile</span>
                <span className="block text-primary">Experiences.</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Tactile brain-training and casual puzzle games for Android—built offline-first, player-first, and zero-bloat.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={featured.playStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button size="lg" className="cursor-pointer gap-2">
                    Get it on Google Play
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
                <Link href="/games">
                  <Button variant="secondary" size="lg" className="cursor-pointer gap-2">
                    Explore games
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Dual Game Artwork Showcase */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              {games.slice(0, 2).map((game, i) => (
                <Link
                  key={game.id}
                  href={`/games/${game.id}`}
                  className="clay-card group flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
                >
                  <div className="relative aspect-[2/1] overflow-hidden bg-muted/60">
                    <img
                      src={game.featureGraphic || game.screenshots?.[0] || game.imageUrl}
                      alt={`${game.title} feature graphic`}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center gap-3 p-4">
                    <img
                      src={game.imageUrl}
                      alt={`${game.title} icon`}
                      className="h-11 w-11 shrink-0 rounded-2xl object-cover shadow-md"
                    />
                    <div className="min-w-0">
                      <h2 className="truncate font-heading text-sm font-bold text-foreground transition-colors group-hover:text-primary">
                        {game.title}
                      </h2>
                      <p className="truncate text-xs text-muted-foreground">
                        {game.genre} · v{game.version}
                      </p>
                    </div>
                  </div>
                  <div className="mt-auto px-4 pb-4">
                    <span
                      className={
                        i === 0
                          ? 'clay-pill inline-flex w-full items-center justify-center bg-primary/10 py-1.5 font-mono text-[11px] font-semibold text-primary'
                          : 'clay-pill inline-flex w-full items-center justify-center bg-accent/10 py-1.5 font-mono text-[11px] font-semibold text-accent'
                      }
                    >
                      Play on Android →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Tinted Tactile Clay Stat Tiles */}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {company.stats.map((stat, idx) => {
              const v = statValues[stat.label] ?? { n: Number(stat.value) || 0 }
              return (
                <div
                  key={stat.label}
                  className={`${statTints[idx % statTints.length]} flex items-baseline justify-between rounded-3xl px-5 py-4`}
                >
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    {stat.label}
                  </span>
                  <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
                    <AnimatedCounter value={v.n} decimals={v.decimals ?? 0} suffix={v.suffix ?? ''} />
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── 2. Balanced 2-Column Games Showcase ── */}
      <section className="border-y border-border/60 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Catalog"
              title="Our Android games"
              description="Every title crafted offline-first with crisp mechanics and zero bloat."
            />
            <Link href="/games" className="link-underline hidden shrink-0 items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <StaggerReveal className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {games.map((game, i) => (
              <StaggerChild key={game.id}>
                <GameShowcaseCard game={game} index={i} />
              </StaggerChild>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ── 3. Why Appmigo (Pastel Clay Cards) ── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              align="center"
              eyebrow="Why Appmigo"
              title="Player-first, quality-obsessed"
              description="Thoughtful game design with seamless mechanics — built to challenge the mind and delight players."
            />
          </ScrollReveal>
          <StaggerReveal className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {company.values.map((v, idx) => (
              <StaggerChild key={v.title}>
                <div className={`${valueTints[idx % valueTints.length]} h-full rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1`}>
                  <h3 className="font-heading text-base font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
                </div>
              </StaggerChild>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ── 4. Studio journey ── */}
      <section className="border-y border-border/60 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Studio journey"
              title="One developer, serious craftsmanship"
              description="Founded in 2026 in Mumbai. Small scope, high polish — every release earns its place."
            />
            <Link href="/about" className="link-underline mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
              More about Appmigo <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <StudioJourney />
          </ScrollReveal>
        </div>
      </section>

      {/* ── 5. Latest updates ── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex items-end justify-between gap-4">
            <SectionHeading eyebrow="News" title="Latest updates" />
            <Link href="/news" className="link-underline hidden shrink-0 items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {newsArticles.slice(0, 2).map((article) => (
              <ScrollReveal key={article.id}>
                <Link href={`/news/${article.id}`} className="group block h-full">
                  <article className="clay-card h-full p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                    <div className="mb-4 flex items-center gap-2">
                      <span className="clay-pill inline-flex items-center gap-1.5 bg-muted/70 px-3 py-1 font-mono text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 text-primary" />
                        {formatDate(article.publishedAt)}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-bold transition-colors group-hover:text-primary">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {article.excerpt}
                    </p>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Support & Final CTA ── */}
      <section className="border-t border-border/60 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading
              align="center"
              eyebrow="Support"
              title="How can we help?"
              description="Instant answers, bug reports, and human help within 24 hours."
            />
          </ScrollReveal>
          <StaggerReveal className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { icon: MessageCircleMore, title: 'AI support', text: 'Instant answers 24/7', href: '/support/ai' },
              { icon: HelpCircle, title: 'FAQ', text: 'Common questions', href: '/faq' },
              { icon: LifeBuoy, title: 'Support center', text: 'Bugs, contact, notes', href: '/support' },
            ].map((c, idx) => (
              <StaggerChild key={c.title}>
                <Link href={c.href} className="clay-card group flex h-full items-center gap-4 p-5 transition-transform duration-300 hover:-translate-y-1">
                  <span className={`${supportTints[idx % supportTints.length]} flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl`}>
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-heading text-sm font-bold">{c.title}</span>
                    <span className="block text-sm text-muted-foreground">{c.text}</span>
                  </span>
                  <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
                </Link>
              </StaggerChild>
            ))}
          </StaggerReveal>
        </div>
      </section>
    </div>
  )
}
