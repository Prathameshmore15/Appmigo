export interface Game {
  id: string
  title: string
  tagline: string
  description: string
  longDescription: string
  genre: string
  rating: number
  version: string
  releaseDate: string
  developer: string
  features: string[]
  imageUrl: string
  featureGraphic?: string
  playStoreUrl: string
  packageName: string
  status?: 'published' | 'upcoming'
  screenshots?: string[]
  roles?: string[]
  coreLoop?: string
  designNotes?: string
}

export const games: Game[] = [
  {
    id: 'speed-memory',
    title: 'Speed Memory Challenge',
    tagline: 'Test your memory. Beat your best.',
    description: 'Test your memory, sharpen your focus, and challenge your brain with the most addictive memory game on Android!',
    longDescription: '🏆 Speed Memory Challenge - The Ultimate Brain Training Game!\n\nTest your memory, sharpen your focus, and challenge your brain with the most addictive memory game on Android! Perfect brain training for all ages - kids, adults, and seniors looking to improve cognitive skills.\n\n🎮 HOW TO PLAY\nWatch the sequence of icons flash on the grid. When the pattern stops, tap the icons in the exact same order. The faster you tap, the higher your combo score! Simple to learn, challenging to master.\n\n⚡ 5 EXCITING GAME MODES\n• Classic: The original memory challenge - test your pattern memory\n• Chaos: Random patterns that keep you guessing\n• Reverse: Tap the sequence backwards! Ultimate brain test\n• Daily: New challenge every day with bonus rewards\n• Blitz: 60-second speed run for high scores\n\n🎯 DIFFICULTY LEVELS\n• Easy: Perfect for beginners starting their brain training journey\n• Normal: Standard challenge for regular memory practice\n• Hard: For memory masters who love a real brain challenge\n\n🎁 EARN REWARDS\n• Collect coins by playing and winning\n• Unlock 12+ unique icon packs (animals, space, food & more!)\n• Daily login bonuses for consistent brain training\n• Free power-ups: hints, time boosts, freeze time & more\n• Achievement system with 28+ trophies to unlock\n\n🧠 BRAIN TRAINING BENEFITS\n• Improve short-term memory and recall\n• Enhance concentration & focus skills\n• Boost cognitive speed and reaction time\n• Perfect mental workout for all ages\n\n✨ WHY THIS MEMORY GAME IS SPECIAL\n• Beautiful dark & light themes (auto-detects system theme)\n• Haptic feedback for immersive brain training\n• Sound effects & music (optional)\n• Offline play - no internet required',
    genre: 'Puzzle',
    rating: 4.5,
    version: '1.0.7',
    releaseDate: '2026',
    developer: 'Appmigo',
    features: ['5 Game Modes', '3 Difficulty Levels', '12+ Icon Packs', '28+ Achievements', 'Offline Play', 'Dark/Light Theme'],
    imageUrl: 'https://play-lh.googleusercontent.com/rW_A_K9Lja4QiKXXJCo0GJGXYivHXJv-1bP6mJPmiU34KaQMVwO0TdNR7ouTg8KX2NXmR_e-5HG2e_qu3Mhv=w480-h960',
    featureGraphic: 'https://play-lh.googleusercontent.com/cn7Ps2VWXAwuG5aXMRCIJBY_ExWJD9fcx5pbIp1WyAiYuPfRC3r1qinXzWGr07dLSR5QDQUm8BAHljwiz2Sw4w=w1052-h592',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.appmigo.speedmemorychallenge',
    packageName: 'com.appmigo.speedmemorychallenge',
    status: 'published',
    roles: ['Solo Developer', 'Game Design', 'Android UI/UX'],
    coreLoop: 'Watch the grid sequence flash, then tap icons in exact order before the timer runs out to build combo multipliers.',
    designNotes: 'Designed around zero-latency tap feedback, auto-synced dark/light themes, haptic cues, and 100% offline play.',
    screenshots: [
      'https://play-lh.googleusercontent.com/r7oQYMaTO7OGhgCUymIa5zFsH-Ib0jkF_9TVvGugQsRE3ePfEqeLl_mj3aUzOAA7aDOXrC8bc-kLrPWHFgsJZQ=w1052-h592',
      'https://play-lh.googleusercontent.com/FxNfDswYQNFU3SKJIIxl_hDQmsinhnB7UNlL8rYgZozG8-_2eaA_dkrO7KJ0hib2-YIzX8zczsIBFtk_oyPuW9c=w1052-h592',
      'https://play-lh.googleusercontent.com/4A5N6LFsvFYYGsW0ltvowXHREZJk9hPB4G2qIDe6J6hKoAr4Pbqu8MkblAmnr17S1loUQ95T1kUONMUNwDfiVQ=w1052-h592',
      'https://play-lh.googleusercontent.com/CcmfFC7sOum3LfIm_YAyxScK2iRvsJar0f2bxl1Uo9oW6rfpIJiLLn7N2oC7OqsOi_6lPbAa9sEpGydfi-JC9Q=w1052-h592',
      'https://play-lh.googleusercontent.com/akrJbZ13sHOiKijY62PbeBa9U4CPV4a2AHIrZVvpzO1ontVtlpF0v63i_UdQ9lkEcGHc4YKW3zrPmDedHMD0=w1052-h592',
      'https://play-lh.googleusercontent.com/6ee00UIYsuLXdB3UpAQhrMR9J9MYWZJnmLTGmyAbGmuPZKDId9GmHpHWL7VvYLO17-8qsoHVsvG1TyCBVKPdrw=w1052-h592',
    ],
  },
  {
    id: 'tile-debt',
    title: 'Tile Debt',
    tagline: 'Every move has a cost.',
    description: 'Strategic casual puzzle game where you clear tiles to pay off financial liabilities.',
    longDescription: 'Clear matching rows and tile sets to pay off financial liabilities before the board fills up in this strategic grid puzzle.\n\nFeatures:\n• Strategic Grid Gameplay: Clear matching rows and tile sets to pay off financial liabilities before the board fills up.\n• Game Modes: Includes competitive timed modes and an Interest-Free Relaxed Mode for casual play.\n• Visual & Audio Effects: High-definition neon particle effects and low-latency Bluetooth audio integration.\n• Cloud Sync: Automated local persistence with optional cloud sync for high scores and user stats.',
    genre: 'Casual Puzzle',
    rating: 0,
    version: '2.1.0',
    releaseDate: '2026',
    developer: 'Appmigo',
    features: ['Strategic Grid Gameplay', 'Multiple Game Modes', 'HD Visual Effects', 'Cloud Sync', 'Offline Play'],
    imageUrl: 'https://play-lh.googleusercontent.com/96e0yslEov8SsCclVcgCgCTtFvNYjbAhMJ0I2IeLudsqUjqTP8LAf8w-QQVxCOBISqlK58J0a9z7MQ0ErCFxMN4=w480-h960',
    featureGraphic: 'https://play-lh.googleusercontent.com/W1Jgve6UTZD9i5--MmceTNpBYgv_cxSxu_WffUcJGIdRdHM1YvuemsQMB9fo3zUbRWNwECcLezSpH_-qGcMQ-mk=w1052-h592',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.appmigo.tile_debt',
    packageName: 'com.appmigo.tile_debt',
    status: 'published',
    roles: ['Solo Developer', 'Systems Design', 'Audio & VFX'],
    coreLoop: 'Clear matching rows and strategic tile combinations to pay down escalating financial liabilities before the grid locks.',
    designNotes: 'Balances pressure in competitive timed runs with an Interest-Free Relaxed Mode, paired with neon particle VFX and local-first cloud sync.',
    screenshots: [
      'https://play-lh.googleusercontent.com/W1Jgve6UTZD9i5--MmceTNpBYgv_cxSxu_WffUcJGIdRdHM1YvuemsQMB9fo3zUbRWNwECcLezSpH_-qGcMQ-mk=w1052-h592',
      'https://play-lh.googleusercontent.com/ImtGV_RsAN4X1knPy1CS7bE9wIHUWV1Y-0dvmykiqE0W1zoROaEnbcXhUbTOUhkNRvcABqf5INmGB8_CHJfnkA=w1052-h592',
      'https://play-lh.googleusercontent.com/nO-By0jxb67g-ajo44pa440jKvE-KeqRt0660eKw-7p-5J0KayRlRTuXLJXnLl5RcBw_76Z2D5pWwnGxy-AVEw=w1052-h592',
      'https://play-lh.googleusercontent.com/1FSnqxrx8AoT1RMLa3gFCxE6xxGRKr0aTFXjeXuvoRRPN63F3SzpnGM3TrbaOtj8BmtwvObFGPYvspJeFRNbewI=w1052-h592',
      'https://play-lh.googleusercontent.com/ezZjswEMLymaDk3HMQW7A6Fx9bNiw9oMjFgxXycqPEkHcDPxl64Iha0HYS9EYfHQ4kuWhwbgzU0cyIr2WRX_Sw=w1052-h592',
      'https://play-lh.googleusercontent.com/StofCRnBVpPyVHdxv8lKJNExGLNb57gjsg37_rT_Czjn6uRlxQU9PXOepJUe4woSKNUXDoL6jcriiPlOscJQ=w1052-h592',
    ],
  },
]

export function getGameBySlug(slug: string): Game | undefined {
  return games.find(g => g.id === slug)
}
