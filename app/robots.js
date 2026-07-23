export default function robots() {
  const SITE = process.env.NEXT_PUBLIC_BASE_URL || 'https://balancedmeal.com'
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }
    ],
    sitemap: SITE + '/sitemap.xml'
  }
}
