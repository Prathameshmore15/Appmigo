export interface NewsArticle {
  id: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  category: 'announcement' | 'update' | 'milestone'
  imageUrl?: string
}

export const newsArticles: NewsArticle[] = [
  {
    id: 'tile-debt-launch',
    title: 'Tile Debt Now Available on Google Play',
    excerpt: 'Clear matching rows and tile sets to pay down liabilities in our newest Android puzzle release.',
    content: 'Tile Debt (com.appmigo.tile_debt) is now live on Google Play! Built for Android with strategic grid gameplay, competitive timed runs, Interest-Free Relaxed Mode, HD neon particle effects, and offline play support. Download it from Google Play Store and share your high scores.',
    publishedAt: '2026-11-28',
    category: 'update',
  },
  {
    id: 'speed-memory-update',
    title: 'Speed Memory Challenge v1.0.7 Update',
    excerpt: 'Five distinct game modes, 28+ achievements, and crisp offline-first brain training on Android.',
    content: 'Speed Memory Challenge continues to grow with Classic, Chaos, Reverse, Daily, and Blitz modes, 12+ unlockable icon packs, haptic feedback, and automatic light/dark theme support—playable completely offline.',
    publishedAt: '2026-07-15',
    category: 'milestone',
  },
  {
    id: 'welcome-to-appmigo',
    title: 'Welcome to Appmigo',
    excerpt: 'We\'re excited to launch our studio website and share our indie Android games with you.',
    content: 'Appmigo was founded in 2026 by Prathamesh More in Mumbai with a simple mission: craft clean, offline-first brain-training and casual puzzle games that respect the player.',
    publishedAt: '2026-01-15',
    category: 'announcement',
  },
]
