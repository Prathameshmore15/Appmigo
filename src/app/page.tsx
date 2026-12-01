'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ChevronRight, Calendar, ExternalLink, LifeBuoy, Mail, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GameShowcaseCard } from '@/components/game/game-showcase-card'
import { ScrollReveal, StaggerReveal, StaggerChild } from '@/components/motion/scroll-reveal'
import { AnimatedCounter } from '@/components/motion/animated-counter'
import { SectionHeading } from '@/components/ui/section-heading'
import { StudioJourney } from '@/components/timeline'
import { games } from '@/data/games'
import { company } from '@/data/company'
import { newsArticles } from '@/data/news'
import { formatDate } from '@/lib/utils'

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

const heroEase = [0.16, 1, 0.3, 1] as const

export default function Home() {
  const reduce = useReducedMotion()

  return (
    <div className="flex flex-col">
      {/* ── 1. Claymorphic Hero (First Viewport) ── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy + Primary CTA */}
            <div className="lg:col-span-6">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: heroEase }}
                className="clay-pill inline-flex items-center gap-2 bg-card px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-primary"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                {company.developer} · Indie Android Studio
              </motion.div>

              <h1 className="mt-6 font-heading text-[2.75rem] font-extrabold leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06, ease: heroEase }}
                  className="block text-foreground"
                >
                  Simple Mobile
                </motion.span>
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.14, ease: heroEase }}
                  className="relative inline-block text-primary"
                >
                  Experiences.
                  <svg
                    className="absolute -bottom-1.5 left-0 w-full sm:-bottom-2"
                    viewBox="0 0 220 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 8 Q 55 0 110 6 T 218 4"
                      stroke="var(--color-accent)"
                      strokeWidth="3.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.span>
              </h1>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: heroEase }}
                className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground"
              >
                Tactile brain-training and casual puzzle games for Android—built offline-first, player-first, and zero-bloat.
              </motion.p>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: heroEase }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a
                  href="https://play.google.com/store/apps/developer?id=Appmigo"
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
              </motion.div>
            </div>

            {/* Dual Game Artwork Showcase */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
              {games.slice(0, 2).map((game, i) => (
                <motion.div
                  key={game.id}
                  initial={reduce ? false : { opacity: 0, y: 22, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.16 + i * 0.1 }}
                  whileHover={reduce ? undefined : { y: -6, scale: 1.015 }}
                  whileTap={reduce ? undefined : { y: 2, scale: 0.985 }}
                  className="h-full"
                >
                  <Link
                    href={`/games/${game.id}`}
                    className="clay-card group flex h-full flex-col overflow-hidden"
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
                        className="h-11 w-11 shrink-0 rounded-2xl object-cover shadow-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-3"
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
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Tinted Tactile Clay Stat Tiles */}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <StaggerReveal className="grid grid-cols-2 gap-4 lg:grid-cols-4" delay={0.1}>
            {company.stats.map((stat, idx) => {
              const v = statValues[stat.label] ?? { n: Number(stat.value) || 0 }
              return (
                <StaggerChild key={stat.label}>
                  <motion.div
                    whileHover={reduce ? undefined : { y: -3, scale: 1.015 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 24 }}
                    className={`${statTints[idx % statTints.length]} flex items-baseline justify-between rounded-3xl px-5 py-4`}
                  >
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </span>
                    <span className="inline-flex items-center gap-2 font-heading text-2xl font-bold tracking-tight text-foreground">
                      {stat.label === 'Games Published' && (
                        <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-label="Google Play" role="img">
                          <path d="M3.6 2.3 C3.2 2.6 3 3.1 3 3.7 V20.3 C3 20.9 3.2 21.4 3.6 21.7 L13.1 12 Z" fill="#00b3ff" />
                          <path d="M16.4 8.4 13.1 12 16.4 15.6 20.6 13.2 C21.3 12.8 21.3 11.2 20.6 10.8 Z" fill="#ffce3a" />
                          <path d="M3.6 21.7 C3.9 21.9 4.3 21.9 4.7 21.7 L16.4 15.6 13.1 12 Z" fill="#00d96b" />
                          <path d="M3.6 2.3 C3.9 2.1 4.3 2.1 4.7 2.3 L16.4 8.4 13.1 12 Z" fill="#ff3a44" />
                        </svg>
                      )}
                      <AnimatedCounter value={v.n} decimals={v.decimals ?? 0} suffix={v.suffix ?? ''} />
                    </span>
                  </motion.div>
                </StaggerChild>
              )
            })}
          </StaggerReveal>
        </div>
      </section>

      {/* ── Studio Ticker Strip ── */}
      <div className="overflow-hidden border-t border-border/60 bg-muted/50 py-4">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-heading text-base font-bold tracking-tight text-muted-foreground/75 sm:gap-14 sm:text-lg">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-10 sm:gap-14" aria-hidden={dup === 1}>
              <span>Offline-First Android Games</span>
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>Zero Bloat · Player-First</span>
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>Built Solo in Mumbai</span>
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>2 Titles Live on Google Play</span>
              <span className="h-2 w-2 rounded-full bg-accent" />
            </div>
          ))}
        </div>
      </div>

      {/* ── 2. Balanced 2-Column Games Showcase ── */}
      <section className="border-y border-border/60 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="clip">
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
          </ScrollReveal>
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
          <ScrollReveal variant="scale">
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
                <motion.div
                  whileHover={reduce ? undefined : { y: -5, scale: 1.02 }}
                  whileTap={reduce ? undefined : { y: 1, scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className={`${valueTints[idx % valueTints.length]} h-full rounded-3xl p-6`}
                >
                  <h3 className="font-heading text-base font-bold text-foreground">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.description}</p>
                </motion.div>
              </StaggerChild>
            ))}
          </StaggerReveal>
        </div>
      </section>

      {/* ── 4. Studio journey ── */}
      <section className="border-y border-border/60 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <ScrollReveal variant="slide">
            <SectionHeading
              eyebrow="Studio journey"
              title="One developer, serious craftsmanship"
              description="Founded in 2026 in Mumbai. Small scope, high polish — every release earns its place."
            />
            <div className="clay-card mt-7 p-6">
              <p className="font-heading text-base font-semibold leading-relaxed text-foreground">
                &ldquo;Games shouldn&apos;t feel like ad traps. Every Appmigo title is crafted to be fast, offline-ready, and genuinely fun to replay.&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3.5 border-t border-border/60 pt-4">
                <span className="clay-pill flex h-11 w-11 shrink-0 items-center justify-center bg-primary font-heading text-sm font-bold text-on-primary">
                  PM
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-foreground">{company.developer}</p>
                  <p className="text-xs text-muted-foreground">Founder · {company.name} · Mumbai</p>
                </div>
              </div>
            </div>
            <Link href="/about" className="link-underline mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
              More about Appmigo <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={0.1}>
            <StudioJourney />
          </ScrollReveal>
        </div>
      </section>

      {/* ── 5. Latest updates ── */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="clip">
            <div className="mb-10 flex items-end justify-between gap-4">
              <SectionHeading eyebrow="News" title="Latest updates" />
              <Link href="/news" className="link-underline hidden shrink-0 items-center gap-1 text-sm font-medium text-primary sm:inline-flex">
                View all <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {newsArticles.slice(0, 2).map((article, idx) => (
              <ScrollReveal key={article.id} variant="fade-up" delay={idx * 0.08}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -5, scale: 1.01 }}
                  whileTap={reduce ? undefined : { y: 1, scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="h-full"
                >
                  <Link href={`/news/${article.id}`} className="group block h-full">
                    <article className="clay-card h-full p-6 sm:p-7">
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
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. Support & Final CTA ── */}
      <section className="border-t border-border/60 bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="scale">
            <SectionHeading
              align="center"
              eyebrow="Support"
              title="How can we help?"
              description="Instant answers, bug reports, and human help within 24 hours."
            />
          </ScrollReveal>
          <StaggerReveal className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              { icon: Mail, title: 'Contact us', text: 'Replies within 24 hours', href: '/contact' },
              { icon: HelpCircle, title: 'FAQ', text: 'Common questions', href: '/faq' },
              { icon: LifeBuoy, title: 'Support center', text: 'Bugs, contact, notes', href: '/support' },
            ].map((c, idx) => (
              <StaggerChild key={c.title}>
                <motion.div
                  whileHover={reduce ? undefined : { y: -5, scale: 1.015 }}
                  whileTap={reduce ? undefined : { y: 1, scale: 0.99 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="h-full"
                >
                  <Link href={c.href} className="clay-card group flex h-full items-center gap-4 p-5">
                    <span className={`${supportTints[idx % supportTints.length]} flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3`}>
                      <c.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block font-heading text-sm font-bold">{c.title}</span>
                      <span className="block text-sm text-muted-foreground">{c.text}</span>
                    </span>
                    <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-primary" />
                  </Link>
                </motion.div>
              </StaggerChild>
            ))}
          </StaggerReveal>

          {/* Closing Founder Contact Panel */}
          <ScrollReveal variant="fade-up" delay={0.1}>
            <div className="clay-card mx-auto mt-16 max-w-5xl p-8 sm:p-12">
              <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                    Let&apos;s talk
                  </p>
                  <h2 className="mt-3 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
                    Got feedback or a game idea?{' '}
                    <span className="text-primary">Drop me a note.</span>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    Game feedback, bug reports, or collaborations—I read every email and reply personally within 24 hours.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a href="mailto:support.appmigo@gmail.com">
                    <Button size="lg" className="cursor-pointer gap-2">
                      <Mail className="h-4 w-4" />
                      support.appmigo@gmail.com
                    </Button>
                  </a>
                  <Link href="/contact">
                    <Button variant="secondary" size="lg" className="cursor-pointer gap-2">
                      Contact form
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
