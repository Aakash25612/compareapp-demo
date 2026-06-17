export const demoUser = {
  email: 'user@compare.app',
  password: 'demo123',
  name: 'Jordan Lee',
  userId: 'USR-2847',
  ratingsCount: 23,
  tier: 2,
  tierName: 'Bronze',
  nextTierAt: 50,
  confidence: 68,
  tokens: 7,
  tokensTotal: 10,
  plan: 'Pro',
  billingDate: 'Jul 15, 2026',
}

export const tiers = [
  { level: 1, name: 'Starter', min: 0, max: 24 },
  { level: 2, name: 'Bronze', min: 25, max: 49 },
  { level: 3, name: 'Silver', min: 50, max: 99 },
  { level: 4, name: 'Gold', min: 100, max: 249 },
  { level: 5, name: 'Platinum', min: 250, max: null },
]

export const sampleImages = [
  { id: 'img1', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop', meta: { category: 'Landscape', source: 'Set A', resolution: '1200×800' } },
  { id: 'img2', url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=400&fit=crop', meta: { category: 'Landscape', source: 'Set B', resolution: '1200×800' } },
  { id: 'img3', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop', meta: { category: 'Nature', source: 'Set A', resolution: '1080×1080' } },
]

export const history = [
  { id: 'h1', userId: 'USR-1092', date: 'Jun 16, 2026', score: 7.4, confidence: 72, yourRating: 8.2, theirRating: 6.6 },
  { id: 'h2', userId: 'USR-3301', date: 'Jun 14, 2026', score: 5.1, confidence: 45, yourRating: 6.0, theirRating: 4.2 },
  { id: 'h3', userId: 'USR-2847', date: 'Jun 12, 2026', score: 8.9, confidence: 81, yourRating: 9.1, theirRating: 8.7 },
  { id: 'h4', userId: 'USR-5510', date: 'Jun 10, 2026', score: 3.2, confidence: 38, yourRating: 4.5, theirRating: 1.9 },
]

export const alerts = [
  { id: 'a1', type: 'comparison', message: 'USR-1092 completed a new comparison with you', time: '2h ago', read: false },
  { id: 'a2', type: 'confidence', message: 'Confidence with USR-3301 reached 50%', time: '1d ago', read: false },
  { id: 'a3', type: 'comparison', message: 'USR-5510 started a comparison', time: '2d ago', read: true },
  { id: 'a4', type: 'tier', message: 'You reached Bronze tier!', time: '3d ago', read: true },
]

export const plans = [
  { id: 'basic', name: 'Basic', price: 4.99, tokens: 5, features: ['5 comparisons/mo', 'Standard confidence', 'History access'] },
  { id: 'pro', name: 'Pro', price: 9.99, tokens: 10, popular: true, features: ['10 comparisons/mo', 'AI insights', 'Priority matching', 'Share analytics'] },
  { id: 'premium', name: 'Premium', price: 19.99, tokens: 25, features: ['25 comparisons/mo', 'Advanced AI insights', 'Unlimited history', 'Early access'] },
]

export const aiInsight = `Your comparison patterns show a strong preference for landscape imagery with cooler color tones. You and USR-1092 align 72% on nature scenes but diverge on urban photography — your average gap is 2.3 points on cityscapes. Confidence is trending upward; 3 more shared ratings could unlock Silver-tier matching accuracy.`

export const adminStats = {
  totalUsers: 4821,
  subscribers: 1247,
  activeToday: 312,
  comparisonsToday: 89,
  revenue: '$12,430',
}
