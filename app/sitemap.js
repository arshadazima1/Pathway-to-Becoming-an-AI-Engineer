const SITE = process.env.NEXT_PUBLIC_BASE_URL || 'https://balancedmeal.com'
export default function sitemap() {
  const now = new Date()
  return [
    { url: SITE + '/', lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: SITE + '/#menu', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: SITE + '/#plans', lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: SITE + '/#how', lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: SITE + '/#faq', lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: SITE + '/dashboard', lastModified: now, changeFrequency: 'monthly', priority: 0.5 }
  ]
}
