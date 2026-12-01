import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Metadata } from 'next'
import { Star, BugPlay, HelpCircle, Mail, ArrowLeft, ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Timeline } from '@/components/timeline'
import { Accordion } from '@/components/ui/accordion'
import { ScrollReveal } from '@/components/motion/scroll-reveal'
import { SectionHeading } from '@/components/ui/section-heading'
import { games, getGameBySlug } from '@/data/games'
import { getReleasesByGame } from '@/data/releases'
import { getFAQsByGame } from '@/data/faqs'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return games.map(g => ({ slug: g.id }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const game = getGameBySlug(slug)
  if (!game) return { title: 'Game Not Found' }
  const description = `${game.description} Available on Google Play (${game.packageName}).`
  return {
    title: `${game.title} — Android ${game.genre} on Google Play`,
    description,
    keywords: [game.title, `${game.title} Play Store`, `${game.title} Android`, game.packageName, 'Appmigo'],
    openGraph: {
      title: `${game.title} — ${game.tagline}`,
      description,
      images: game.featureGraphic ? [game.featureGraphic] : [game.imageUrl],
    },
  }
}

export default async function GameDetailPage({ params }: PageProps) {
  const { slug } = await params
  const game = getGameBySlug(slug)

  if (!game) notFound()

  const gameReleases = getReleasesByGame(game.id)
  const gameFAQs = getFAQsByGame(game.id)
  const isUpcoming = game.status === 'upcoming'

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <Link href="/games" className="link-underline inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to Games
          </Link>
          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-4">
                <div className="clay-card !rounded-2xl shrink-0 overflow-hidden p-1.5">
                  <img
                    src={game.imageUrl}
                    alt={`${game.title} icon`}
                    className="h-16 w-16 rounded-xl object-cover"
                  />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-primary">
                    {isUpcoming ? 'Coming soon' : game.genre}
                  </p>
                  <h1 className="mt-1 font-heading text-4xl font-bold tracking-tight sm:text-5xl">{game.title}</h1>
                </div>
              </div>
              <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{game.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Badge variant="primary">{game.genre}</Badge>
                {isUpcoming ? (
                  <Badge variant="accent">Coming Soon</Badge>
                ) : (
                  <>
                    {game.rating > 0 && (
                      <span className="inline-flex items-center gap-1 text-sm">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="font-medium">{game.rating}</span>
                      </span>
                    )}
                    <span className="font-mono text-xs text-muted-foreground">v{game.version}</span>
                    <span className="font-mono text-xs text-muted-foreground">· {game.releaseDate}</span>
                  </>
                )}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                {isUpcoming ? (
                  <Link href="/release-notes">
                    <Button variant="secondary" className="cursor-pointer">Follow development</Button>
                  </Link>
                ) : (
                  <a href={game.playStoreUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="lg" className="cursor-pointer gap-2">
                      <ExternalLink className="h-4 w-4" /> View on Google Play
                    </Button>
                  </a>
                )}
                <Link href="/support/bug-report">
                  <Button variant="secondary" size="lg" className="cursor-pointer gap-2">
                    <BugPlay className="h-4 w-4" /> Report a Bug
                  </Button>
                </Link>
              </div>
            </div>
            <div className="lg:col-span-2">
              {game.screenshots?.[0] ? (
                <div className="clay-card overflow-hidden p-3">
                  <img
                    src={game.screenshots[0]}
                    alt={`${game.title} screenshot`}
                    loading="lazy"
                    className="aspect-video w-full rounded-2xl object-cover"
                  />
                </div>
              ) : (
                <div className="clay-card flex aspect-video items-center justify-center p-4">
                  <img src={game.imageUrl || '/appmigo-icon.svg'} alt={game.title} loading="lazy" className="h-24 w-24 rounded-2xl object-cover" />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="space-y-12 lg:col-span-2">
            {game.screenshots && game.screenshots.length > 1 && (
              <ScrollReveal>
                <h2 className="font-heading text-xl font-semibold">Screenshots</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {game.screenshots.map((shot, idx) => (
                    <div key={shot} className="clay-card !rounded-2xl overflow-hidden p-2.5">
                      <img
                        src={shot}
                        alt={`${game.title} screenshot ${idx + 1}`}
                        loading="lazy"
                        className="aspect-video w-full rounded-xl object-cover"
                      />
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            )}

            {(game.roles || game.coreLoop || game.designNotes) && (
              <ScrollReveal>
                <div className="clay-card space-y-5 p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-heading text-xl font-semibold">Case Study &amp; Mechanics</h2>
                    {game.roles && (
                      <div className="flex flex-wrap gap-1.5">
                        {game.roles.map((role) => (
                          <span
                            key={role}
                            className="clay-pill bg-primary/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-primary"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  {game.coreLoop && (
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-primary">
                        Core Gameplay Loop
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{game.coreLoop}</p>
                    </div>
                  )}
                  {game.designNotes && (
                    <div>
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                        Design &amp; Engineering Notes
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{game.designNotes}</p>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            )}

            <ScrollReveal>
              <SectionHeading eyebrow="Gameplay" title="About this game" />
              <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{game.longDescription}</p>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-heading text-xl font-semibold">Features</h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {game.features.map((f) => (
                  <div key={f} className="clay-card !rounded-2xl flex items-center gap-2.5 px-4 py-3 text-sm font-medium">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-primary" />
                    {f}
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <h2 className="font-heading text-xl font-semibold">Release timeline</h2>
              <div className="mt-5">
                {gameReleases.length > 0 ? (
                  <Timeline releases={gameReleases} />
                ) : (
                  <p className="text-sm text-muted-foreground">No release notes yet.</p>
                )}
              </div>
            </ScrollReveal>

            {gameFAQs.length > 0 && (
              <ScrollReveal>
                <h2 className="font-heading text-xl font-semibold">Related FAQs</h2>
                <Accordion
                  items={gameFAQs.map(faq => ({
                    id: faq.id,
                    title: faq.question,
                    content: faq.answer,
                  }))}
                />
              </ScrollReveal>
            )}
          </div>

          <div className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <Card>
              <CardContent className="space-y-2 p-6">
                <h3 className="font-heading font-semibold">Quick actions</h3>
                {isUpcoming ? (
                  <div className="py-4 text-center">
                    <Badge variant="accent" className="text-sm">Coming Soon</Badge>
                    <p className="mt-2 text-sm text-muted-foreground">This game is under development</p>
                  </div>
                ) : (
                  <>
                    <Link href="/support/bug-report" className="block">
                      <Button variant="secondary" className="w-full cursor-pointer justify-start">
                        <BugPlay className="h-4 w-4" /> Report a Bug
                      </Button>
                    </Link>
                    <Link href="/faq" className="block">
                      <Button variant="secondary" className="w-full cursor-pointer justify-start">
                        <HelpCircle className="h-4 w-4" /> View FAQ
                      </Button>
                    </Link>
                    <Link href="/contact" className="block">
                      <Button variant="secondary" className="w-full cursor-pointer justify-start">
                        <Mail className="h-4 w-4" /> Contact Support
                      </Button>
                    </Link>
                  </>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="mb-2 font-heading font-semibold">Details</h3>
                <dl className="space-y-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Developer</dt>
                    <dd className="font-medium">{game.developer}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Version</dt>
                    <dd className="font-mono text-xs">{game.version}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Released</dt>
                    <dd className="font-medium">{game.releaseDate}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Genre</dt>
                    <dd className="font-medium">{game.genre}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Package</dt>
                    <dd className="max-w-[60%] truncate font-mono text-xs">{game.packageName}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
