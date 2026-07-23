import './globals.css'
import { Providers } from './providers'
import { Inter, Playfair_Display } from 'next/font/google'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair', display: 'swap' })

export const metadata = {
  title: 'Balanced Meal — Healthy Meals Delivered Across Dallas-Fort Worth',
  description: 'Chef-crafted, high-protein, macro-friendly meals delivered weekly across DFW. Healthy Eating Made Simple.',
  keywords: 'healthy meal delivery Dallas, meal prep Dallas, high protein meals DFW, weekly meal subscription Dallas, fitness meals Dallas, healthy food delivery Frisco Plano McKinney',
  openGraph: {
    title: 'Balanced Meal — Healthy Eating Made Simple',
    description: 'Chef-crafted healthy meals delivered weekly across Dallas-Fort Worth.',
    type: 'website'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
