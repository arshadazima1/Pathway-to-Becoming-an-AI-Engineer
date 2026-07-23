import './globals.css'
import { Providers } from './providers'
import { DM_Sans, Fraunces } from 'next/font/google'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans', display: 'swap', weight: ['400','500','600','700'] })
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap', axes: ['SOFT','opsz'] })

export const metadata = {
  title: 'Balanced Meal — Right Fuel For The Body | Healthy Meal Delivery DFW',
  description: 'Chef-crafted, high-protein, macro-friendly meals delivered weekly across Dallas-Fort Worth. Right Fuel For The Body.',
  keywords: 'healthy meal delivery Dallas, meal prep Dallas, high protein meals DFW, weekly meal subscription Dallas, fitness meals Dallas, healthy food delivery Frisco Plano McKinney',
  openGraph: {
    title: 'Balanced Meal — Right Fuel For The Body',
    description: 'Chef-crafted healthy meals delivered weekly across Dallas-Fort Worth.',
    type: 'website'
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${fraunces.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
      </head>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
