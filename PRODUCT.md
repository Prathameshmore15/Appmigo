# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Casual Android players discovering Appmigo's brain-training and puzzle games and deciding whether to download them on Google Play, alongside existing players seeking support, FAQs, release notes, or account/privacy information.

## Product Purpose

Appmigo is an independent Android game studio founded in 2026 by Prathamesh More in Mumbai, India. The website introduces the studio's games (*Speed Memory Challenge*, published; *Tile Debt*, upcoming), lets visitors experience the games' mechanics, and drives downloads to Google Play while providing transparent support and legal documentation.

## Positioning

Clean, tactile brain-training and casual puzzle mechanics with offline-first, player-first design — crafted by a solo indie developer with transparent communication and no bloat.

## Operating Context

- Visitors arrive from search, social links, or Google Play listings on mobile or desktop browsers.
- Primary conversion is clicking through to Google Play (`play.google.com/store/apps/details?id=com.appmigo.speedmemorychallenge`) or exploring upcoming releases.
- Secondary workflows include reading news/release notes, browsing FAQs, and submitting support/contact inquiries.

## Capabilities and Constraints

- **Stack:** Next.js 16.2.12 (App Router), React 19.2.4, Tailwind CSS v4, TypeScript 5, `next-themes` (`class` strategy), `lucide-react`, `framer-motion`.
- **Preserved routes:** `/`, `/games`, `/games/[slug]`, `/news`, `/faq`, `/support`, `/about`, `/contact`, `/release-notes`, `/privacy-policy` (with `/privacy` redirect), `/terms`, `/account-deletion`.
- **Data source:** Static TypeScript/JSON data in `src/data/` (`company.ts`, `games.ts`, `news.ts`, `faqs.ts`, `releases.ts`, `tickets.json`, `feature-requests.json`).
- **Assets:** Game SVGs in `public/images/game-speed-memory.svg` and `public/images/game-tile-debt.svg`.

## Brand Commitments

- Studio name: **Appmigo**
- Tagline: **Simple Mobile Experiences**
- Developer: **Prathamesh More** (Mumbai, India)
- Core values: Player-First, Quality, Innovation, Transparency.

## Evidence on Hand

- `src/data/company.ts`: Studio bio, 4 values, Mumbai office, stats (100+ Downloads, 1 Developer, 2 Games Published, 4.5 Avg. Rating).
- `src/data/games.ts`: *Speed Memory Challenge* (v1.0.7, 4.5 rating, 5 modes, 3 difficulties, 12+ icon packs, 28+ achievements, Play Store link + screenshot) and *Tile Debt* (v2.1.0, upcoming).
- `src/data/news.ts`, `src/data/faqs.ts`, `src/data/releases.ts`: Real studio articles, FAQs, and release notes.

## Product Principles

1. **Show the mechanic, don't just describe it:** Let players feel the tactile puzzle/memory rhythm immediately.
2. **Player-first clarity:** Honest, jargon-free copy with clear paths to Google Play and support.
3. **Offline-ready, zero-bloat spirit:** The website should feel as crisp, fast, and responsive as the games themselves.
4. **Solo-studio authenticity:** Grounded in real craft by Prathamesh More rather than generic corporate studio boilerplate.
