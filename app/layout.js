import './globals.css'
import { Providers } from './providers'
import { DM_Sans, Fraunces } from 'next/font/google'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap', weight: ['400','500','600','700'] })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', axes: ['SOFT','opsz'] })

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://balancedmeal.com'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Balanced Meal — Right Fuel For The Body | Healthy Meal Delivery in Dallas-Fort Worth',
    template: '%s | Balanced Meal'
  },
  description: 'Chef-crafted, macro-friendly meals delivered weekly across Dallas-Fort Worth. High protein. Fresh ingredients. Zero preservatives. Pause or cancel anytime.',
  applicationName: 'Balanced Meal',
  authors: [{ name: 'Balanced Meal' }],
  keywords: [
    'healthy meal delivery Dallas','meal prep Dallas','high protein meals DFW',
    'weekly meal subscription Dallas','fitness meals Dallas','healthy food delivery Frisco Plano McKinney',
    'macro-friendly meals','chef-crafted meals DFW','diabetic meal plan Dallas'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Balanced Meal — Right Fuel For The Body',
    description: 'Chef-crafted healthy meals delivered weekly across Dallas-Fort Worth. Pause or cancel anytime.',
    url: SITE_URL,
    siteName: 'Balanced Meal',
    type: 'website',
    locale: 'en_US',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Balanced Meal — Healthy meal delivery DFW' }]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Balanced Meal — Right Fuel For The Body',
    description: 'Chef-crafted healthy meals delivered weekly across DFW.',
    images: ['/og.jpg']
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  category: 'food',
  icons: {
    icon: [
      { url: '/brand/balanced-meal-icon.png', type: 'image/png' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' }
    ],
    shortcut: '/favicon.png',
    apple: '/brand/balanced-meal-icon.png'
  }
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf7ec' },
    { media: '(prefers-color-scheme: dark)', color: '#1f2919' }
  ]
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Restaurant',
      '@id': `${SITE_URL}/#restaurant`,
      name: 'Balanced Meal',
      image: `${SITE_URL}/og.jpg`,
      url: SITE_URL,
      telephone: '+1-469-000-0000',
      priceRange: '$$',
      servesCuisine: ['Healthy','American','Mediterranean','Asian Fusion'],
      address: { '@type': 'PostalAddress', addressLocality: 'Dallas', addressRegion: 'TX', addressCountry: 'US' },
      areaServed: ['Dallas','Plano','Frisco','McKinney','Allen','Irving','Richardson','Garland','Carrollton','The Colony','Lewisville','Prosper','Celina'].map(n => ({ '@type': 'City', name: n })),
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '1200' },
      slogan: 'Right Fuel For The Body'
    },
    {
      '@type': 'Organization',
      name: 'Balanced Meal',
      url: SITE_URL,
      logo: `${SITE_URL}/logo.png`,
      sameAs: ['https://instagram.com/balancedmeal']
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Do you deliver to my city in DFW?', acceptedAnswer: { '@type': 'Answer', text: 'We deliver free to 13 cities across Dallas-Fort Worth including Dallas, Plano, Frisco, McKinney, Allen, Irving, Richardson, Garland, Carrollton, The Colony, Lewisville, Prosper and Celina.' } },
        { '@type': 'Question', name: 'How fresh are the meals?', acceptedAnswer: { '@type': 'Answer', text: 'Every meal is cooked in our DFW kitchen and delivered within 24 hours of preparation. Never frozen. Refrigerate and enjoy within 5 days.' } },
        { '@type': 'Question', name: 'Can I pause or cancel my subscription?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Pause, skip a week, upgrade, or cancel any time directly from your dashboard — no phone calls, no hassle.' } },
        { '@type': 'Question', name: 'Are your meals macro-friendly?', acceptedAnswer: { '@type': 'Answer', text: 'Every meal is portion-controlled with calories, protein, carbs, and fat listed on the card.' } },
        { '@type': 'Question', name: 'Do you use preservatives?', acceptedAnswer: { '@type': 'Answer', text: 'Never. We cook with whole, fresh ingredients and zero preservatives, artificial colors, or fillers.' } }
      ]
    }
  ]
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://images.pexels.com" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-full">Skip to main content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
