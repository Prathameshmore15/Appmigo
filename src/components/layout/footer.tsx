import Link from 'next/link'
import { Mail, MapPin, Clock, ExternalLink, ArrowUpRight, Sparkles } from 'lucide-react'
import { company } from '@/data/company'
import { games } from '@/data/games'

const navigationLinks = [
  { label: 'Games', href: '/games' },
  { label: 'About', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Release Notes', href: '/release-notes' },
  { label: 'Contact', href: '/contact' },
]

const supportLinks = [
  { label: 'Support Center', href: '/support' },
  { label: 'Bug Report', href: '/support/bug-report' },
  { label: 'FAQ', href: '/faq' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Account Deletion', href: '/account-deletion' },
]

export function Footer() {
  return (
    <footer className="relative px-3 pb-6 pt-10 sm:px-6">
      <div className="clay-card mx-auto max-w-6xl p-5 sm:p-7">
        {/* Top brand & primary action strip */}
        <div className="flex flex-col justify-between gap-5 border-b border-border/70 pb-6 lg:flex-row lg:items-center">
          <div className="max-w-md">
            <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Appmigo home">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted p-1.5 shadow-inner transition-transform duration-200 group-hover:scale-105">
                <img src="/appmigo-icon.svg" alt="Appmigo" loading="lazy" className="h-7 w-7" />
              </span>
              <span>
                <span className="block font-heading text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  Appmigo
                </span>
                <span className="block text-xs text-muted-foreground">
                  {company.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
              Independent Android puzzle &amp; brain-training studio founded by {company.developer} in Mumbai. Built offline-first and player-first.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="https://play.google.com/store/apps/developer?id=Appmigo"
              target="_blank"
              rel="noopener noreferrer"
              className="clay-btn-primary inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-on-primary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
            >
              Play on Google Play
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link
              href="/support"
              className="clay-btn-secondary inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2 text-xs font-semibold text-on-secondary transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
            >
              Get Support
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Directory & Game Tiles */}
        <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-12">
          <nav aria-label="Footer studio navigation" className="col-span-1 md:col-span-2">
            <h3 className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-foreground/90">Studio</h3>
            <ul className="space-y-1.5">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer support links" className="col-span-1 md:col-span-2">
            <h3 className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-foreground/90">Support</h3>
            <ul className="space-y-1.5">
              {supportLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer legal links" className="col-span-2 md:col-span-3">
            <h3 className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-foreground/90">Legal &amp; Contact</h3>
            <ul className="space-y-1.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="link-underline text-xs text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3.5 space-y-1.5 text-xs text-muted-foreground">
              <a
                href="mailto:support.appmigo@gmail.com"
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-primary" />
                support.appmigo@gmail.com
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                Mumbai, Maharashtra, India
              </p>
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 shrink-0 text-primary" />
                Responds within 24 hours
              </p>
            </div>
          </nav>

          <div className="col-span-2 md:col-span-5">
            <h3 className="mb-3 font-heading text-xs font-semibold uppercase tracking-wider text-foreground/90">Released Games</h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {games.map((game) => {
                const isLive = game.playStoreUrl && game.playStoreUrl !== '#'
                const cardBody = (
                  <div className="clay-btn-secondary flex h-full flex-col justify-between rounded-xl bg-muted/70 p-3 transition-transform duration-200 hover:-translate-y-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-heading text-xs font-semibold text-foreground">
                        {game.title}
                      </span>
                      <span
                        className={
                          isLive
                            ? 'clay-pill inline-flex shrink-0 items-center gap-1 bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-primary'
                            : 'clay-pill inline-flex shrink-0 items-center gap-1 bg-accent/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent'
                        }
                      >
                        {isLive ? 'Live' : 'Soon'}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate font-mono text-[10px] text-muted-foreground">
                      {game.packageName}
                    </p>
                  </div>
                )

                return isLive ? (
                  <a
                    key={game.id}
                    href={game.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <Link key={game.id} href={`/games/${game.id}`} className="block">
                    {cardBody}
                  </Link>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom colophon */}
        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-border/70 pt-5 text-xs text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-accent" />
            Crafted by {company.developer} in Mumbai
          </p>
        </div>
      </div>
    </footer>
  )
}
