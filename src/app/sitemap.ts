import type { MetadataRoute } from 'next'
import { games } from '@/data/games'

const BASE_URL = 'https://appmigo.vercel.app'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/games',
    '/about',
    '/news',
    '/faq',
    '/support',
    '/release-notes',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/account-deletion',
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' || route === '/games' ? ('weekly' as const) : ('monthly' as const),
    priority: route === '' ? 1 : route === '/games' ? 0.9 : 0.7,
  }))

  const gameRoutes = games.map((game) => ({
    url: `${BASE_URL}/games/${game.id}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  return [...staticRoutes, ...gameRoutes]
}
