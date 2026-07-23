'use client'

import { useEffect, useMemo, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import {
  Leaf, Flame, Truck, Sparkles, Star, Check, ChevronRight, ArrowRight,
  MapPin, Utensils, Shield, Zap, Heart, TrendingUp, Instagram,
  Menu as MenuIcon, X, Award, Salad, ChefHat, Timer, PackageCheck,
  Stethoscope, PiggyBank, Users, Plus, Minus
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Dialog, DialogContent, DialogFooter } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { toast, Toaster } from 'sonner'
import { BrandMark } from '@/components/brand'

/* ---------- constants ---------- */

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1800&q=85&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1547592180-85f173990554?w=1800&q=85&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1712334562767-5d366d0c40d9?w=1800&q=85&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1668665771757-4d42737d295a?w=1800&q=85&auto=format&fit=crop'
]

const DELIVERY_AREAS = ['Dallas','Plano','Frisco','McKinney','Allen','Irving','Richardson','Garland','Carrollton','The Colony','Lewisville','Prosper','Celina']
const CATEGORIES = ['All','High Protein','Vegetarian','Seafood','Low Carb','Chef Signature']

const INGREDIENTS_MAP = {
  'chicken-shawarma-oats-wrap': ['Chicken breast','Spinach oats wrap','Tahini yogurt','Pickled onion','Arugula','Sumac'],
  'black-rice-cottage-cheese': ['Forbidden black rice','Cottage cheese','Bell peppers','Zucchini','Fresh herbs','EVOO'],
  'chickpea-pasta-tilapia': ['Chickpea fusilli','Wild tilapia','Lemon-pepper butter','Asparagus','Cherry tomato','Parsley'],
  'chickpea-pasta-shrimp': ['Chickpea fusilli','Gulf shrimp','Cherry tomato','Garlic','EVOO','Basil'],
  'seekh-kebab-quinoa': ['Grass-fed beef','Saffron quinoa','Mint yogurt','Cucumber','Red onion','Cilantro'],
  'cauliflower-fried-rice-chicken': ['Cauliflower rice','Chicken breast','Chili','Scallions','Sesame','Ginger'],
  'mongolian-beef-ramen': ['Grass-fed beef','Whole-wheat ramen','Bok choy','Five-spice broth','Scallion','Ginger']
}

const TESTIMONIALS = [
  { name: 'Marcus T.', role: 'Frisco · Lost 22 lbs',       quote: 'Balanced Meal completely fixed my nutrition. The macros are dialed in and the food tastes like a chef made it — because it did.', rating: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop&crop=faces' },
  { name: 'Priya S.',   role: 'Plano · Busy Mom of 3',      quote: 'I stopped meal prepping on Sundays. The kids love it, my energy is up, and I finally have my weekends back.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop&crop=faces' },
  { name: 'Jordan K.',  role: 'Dallas · Bodybuilder',       quote: 'The 24-meal plan is a game changer. Hitting 200g protein daily without cooking or thinking about it.', rating: 5, avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80&auto=format&fit=crop&crop=faces' },
  { name: 'Elena R.',   role: 'McKinney · Type-2 Diabetic', quote: 'My A1C dropped from 7.8 to 6.1 in four months. The portion control and quality is unreal.', rating: 5, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop&crop=faces' }
]

const FAQ_ITEMS = [
  { q: 'Do you deliver to my city in DFW?', a: 'Yes — we deliver free to 13 cities across Dallas-Fort Worth: Dallas, Plano, Frisco, McKinney, Allen, Irving, Richardson, Garland, Carrollton, The Colony, Lewisville, Prosper and Celina.' },
  { q: 'How fresh are the meals?', a: 'Every meal is cooked in our DFW kitchen and delivered within 24 hours of preparation. Never frozen. Refrigerate and enjoy within 5 days.' },
  { q: 'Can I pause or cancel my subscription?', a: 'Yes. Pause, skip a week, upgrade, or cancel any time from your dashboard — no phone calls, no fine print.' },
  { q: 'Are the meals macro-friendly?', a: 'Every meal is portion-controlled with calories, protein, carbs, and fat listed on the card. Our menu is designed by dietitians for fat loss, maintenance and muscle gain.' },
  { q: 'Do you use preservatives?', a: 'Never. We cook with whole, fresh ingredients and zero preservatives, artificial colors or fillers.' },
  { q: 'How do I heat the meals?', a: 'Microwave for 2–3 minutes or reheat on the stovetop. Each meal ships with heating instructions on the label.' },
  { q: 'What if I have allergies?', a: 'Every meal card lists ingredients and allergens. Contact us and we’ll help you plan a safe rotation.' },
  { q: 'When are deliveries scheduled?', a: 'Sundays and Wednesdays across DFW. You’ll get an SMS with a two-hour window on delivery day.' }
]

/* ---------- utility hooks ---------- */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px' })
    ids.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}

function useCountUp(target, duration = 1800) {
  const [val, setVal] = useState(0)
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) { setVal(target); return }
    let started = false
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started) {
        started = true
        const start = performance.now()
        const tick = (t) => {
          const p = Math.min(1, (t - start) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setVal(Math.floor(target * eased))
          if (p < 1) requestAnimationFrame(tick)
          else setVal(target)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.3 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [target, duration, reduce])
  return [val, ref]
}

function useFavorites() {
  const [favs, setFavs] = useState(new Set())
  useEffect(() => {
    try { const s = JSON.parse(localStorage.getItem('bm_favs') || '[]'); setFavs(new Set(s)) } catch {}
  }, [])
  const toggle = useCallback((id) => {
    setFavs(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id); else next.add(id)
      try { localStorage.setItem('bm_favs', JSON.stringify([...next])) } catch {}
      return next
    })
  }, [])
  return [favs, toggle]
}

/* ---------- shared motion presets ---------- */

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}
const stagger = { transition: { staggerChildren: 0.08 } }

/* ---------- NAV ---------- */

function Navbar({ onCTA }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const sections = useMemo(() => ['top','menu','why','how','plans','calculator','delivery','faq'], [])
  const active = useActiveSection(sections)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [
    { id: 'menu', label: 'Menu' },
    { id: 'why', label: 'Why Us' },
    { id: 'how', label: 'How it Works' },
    { id: 'plans', label: 'Plans' },
    { id: 'calculator', label: 'Macros' },
    { id: 'faq', label: 'FAQ' }
  ]
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'py-2' : 'py-3'}`}>
      <div className="container">
        <div className={`flex items-center justify-between rounded-full transition-all duration-300 ${scrolled ? 'glass shadow-[0_10px_40px_-15px_rgba(31,41,25,0.25)] px-4 md:px-5 h-14' : 'px-4 md:px-5 h-16'}`}>
          <a href="#top" aria-label="Balanced Meal home" className="flex items-center gap-3 shrink-0">
            <BrandMark className="h-11 w-11" />
            <div className="leading-none hidden sm:block">
              <div className="font-serif text-xl font-semibold tracking-tight text-olive-deep"><span className="italic">b</span>alanced <span className="italic">meal</span></div>
              <div className="text-[8.5px] uppercase tracking-[0.28em] text-olive/70 mt-1 font-medium">Right Fuel For The Body</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium" aria-label="Main navigation">
            {links.map(l => {
              const isActive = active === l.id
              return (
                <a key={l.id} href={`#${l.id}`} className={`relative px-3.5 py-2 rounded-full transition ${isActive ? 'text-primary' : 'text-olive-deep/70 hover:text-olive-deep'}`}>
                  {l.label}
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-primary/10 -z-10" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
                </a>
              )
            })}
          </nav>
          <div className="hidden lg:flex items-center gap-2">
            <a href="/dashboard" className="text-sm font-medium hover:text-primary transition px-3">Sign in</a>
            <Button onClick={onCTA} className="bg-olive-deep hover:bg-primary text-white rounded-full px-5 h-10 shadow-[0_10px_30px_-10px_rgba(31,41,25,0.5)] font-medium">
              Subscribe <ArrowRight className="ml-1 h-4 w-4" />
            </Button>
          </div>
          <button className="lg:hidden p-2 -mr-2 rounded-full hover:bg-cream" onClick={() => setOpen(v => !v)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="lg:hidden container mt-2">
            <div className="glass rounded-3xl p-3">
              <div className="flex flex-col">
                {links.map(l => (
                  <a key={l.id} onClick={() => setOpen(false)} href={`#${l.id}`} className={`px-4 py-3 rounded-2xl text-base font-medium ${active===l.id ? 'bg-primary/10 text-primary' : 'hover:bg-cream'}`}>{l.label}</a>
                ))}
                <a onClick={() => setOpen(false)} href="/dashboard" className="px-4 py-3 rounded-2xl text-base font-medium hover:bg-cream text-primary">Sign in →</a>
                <Button onClick={() => { setOpen(false); onCTA() }} className="mt-2 rounded-full bg-olive-deep text-white h-12 font-medium">Subscribe Now</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------- HERO ---------- */

function StatCounter({ label, target, suffix = '', prefix = '' }) {
  const [val, ref] = useCountUp(target)
  return (
    <div ref={ref} className="text-center">
      <div className="font-serif text-3xl md:text-4xl font-semibold text-white tabular-nums">{prefix}{val.toLocaleString()}{suffix}</div>
      <div className="text-[10px] md:text-xs uppercase tracking-[0.22em] text-white/60 mt-1">{label}</div>
    </div>
  )
}

function Hero({ onCTA, onMenu }) {
  const [idx, setIdx] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setIdx(i => (i+1) % HERO_IMAGES.length), 6000)
    return () => clearInterval(t)
  }, [reduce])

  return (
    <section id="top" className="relative min-h-[100svh] overflow-hidden bg-olive-deep pt-24 pb-16 md:pt-28 md:pb-24">
      {/* animated background image */}
      <AnimatePresence>
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
          aria-hidden="true"
        >
          <img src={HERO_IMAGES[idx]} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-olive-deep/85 via-olive-deep/55 to-olive-deep/85" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 30% 40%, rgba(83,108,64,0.35), transparent 50%), linear-gradient(to top, #1f2919 0%, transparent 40%, transparent 60%, rgba(31,41,25,0.7) 100%)' }} />
        </motion.div>
      </AnimatePresence>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 xl:col-span-7 text-white">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="inline-flex items-center gap-2 glass-dark rounded-full pl-1.5 pr-4 py-1 mb-6 text-white/90 text-xs font-medium">
              <span className="inline-flex items-center gap-1 bg-primary/90 text-white rounded-full px-2 py-0.5 text-[10px] uppercase tracking-widest font-semibold"><Sparkles className="h-3 w-3" /> New</span>
              <span className="tracking-wider">This week&apos;s menu is now live · DFW</span>
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }} className="font-serif text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-semibold leading-[0.95] tracking-tight text-balance">
              Right fuel.
              <br />
              <span className="italic" style={{ background:'linear-gradient(90deg,#dde8b9,#efe3c8,#dde8b9)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>Real cooking.</span>
              <br />
              Delivered weekly.
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7 }} className="mt-6 text-base md:text-xl text-white/80 max-w-xl leading-relaxed">
              Chef-crafted, macro-balanced meals delivered fresh across Dallas-Fort Worth. High protein. Zero preservatives. Pause or cancel any week.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.7 }} className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button size="lg" onClick={onCTA} className="bg-primary hover:bg-[#3d5230] text-white rounded-full h-14 px-8 text-base font-semibold shadow-[0_20px_60px_-15px_rgba(83,108,64,0.7)]">
                Start your plan <ArrowRight className="ml-1.5 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={onMenu} className="bg-white/10 border-white/25 text-white hover:bg-white hover:text-olive-deep backdrop-blur-md rounded-full h-14 px-8 text-base font-semibold">
                See this week&apos;s menu
              </Button>
            </motion.div>

            {/* Trust row */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-x-6">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {TESTIMONIALS.slice(0,4).map(t => (
                    <img key={t.name} src={t.avatar} alt="" className="h-8 w-8 rounded-full ring-2 ring-olive-deep object-cover" />
                  ))}
                </div>
                <div className="leading-tight">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_,i) => <Star key={i} className="h-3.5 w-3.5" style={{color:'#efe3c8',fill:'#efe3c8'}} />)}
                    <span className="ml-1 text-white/90 text-sm font-semibold">4.9</span>
                  </div>
                  <div className="text-[11px] text-white/60 uppercase tracking-wider">1,200+ DFW customers</div>
                </div>
              </div>
              <div className="hidden sm:block w-px h-8 bg-white/15" />
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <svg viewBox="0 0 48 48" className="h-5 w-5" aria-hidden="true">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.7 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
                <span><span className="text-white font-semibold">Rated 5.0</span> on Google</span>
              </div>
            </motion.div>

            {/* Trust badges */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-10 grid grid-cols-3 gap-2 max-w-lg">
              {[
                { icon: Leaf, l: 'Zero preservatives' },
                { icon: Truck, l: 'Free DFW delivery' },
                { icon: Award, l: 'Nutritionist approved' }
              ].map(b => (
                <div key={b.l} className="glass-dark rounded-2xl px-3 py-3 flex items-center gap-2">
                  <div className="h-7 w-7 rounded-lg bg-primary/25 flex items-center justify-center shrink-0"><b.icon className="h-3.5 w-3.5 text-white" /></div>
                  <span className="text-[11px] font-medium text-white/90 leading-tight">{b.l}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right floating cards */}
          <div className="lg:col-span-5 xl:col-span-5 relative min-h-[380px] hidden md:block" aria-hidden="true">
            <motion.div initial={{ opacity: 0, x: 30, y: -10 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }} className="absolute top-4 right-0 lg:right-4 w-64 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 animate-float">
              <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=85&auto=format&fit=crop" alt="" className="w-full aspect-[4/5] object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/70 to-transparent text-white">
                <div className="text-[10px] uppercase tracking-widest opacity-80">This week</div>
                <div className="font-serif text-xl font-semibold leading-tight">Chicken Shawarma Wrap</div>
                <div className="text-xs opacity-80 mt-1">42g protein · 480 kcal</div>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -30, y: 20 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ delay: 0.7, duration: 0.9 }} className="absolute top-56 left-0 lg:left-2 w-52 rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 animate-float" style={{ animationDelay: '2s' }}>
              <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85&auto=format&fit=crop" alt="" className="w-full aspect-square object-cover" />
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9 }} className="absolute bottom-4 right-8 glass rounded-2xl p-4 w-56 shadow-xl">
              <div className="flex items-center gap-2 mb-2"><PackageCheck className="h-4 w-4 text-primary" /><span className="text-[10px] uppercase tracking-widest text-olive/70 font-semibold">Delivered today</span></div>
              <div className="font-serif text-lg font-semibold leading-tight">4,287 meals</div>
              <div className="text-xs text-muted-foreground">across 13 DFW cities</div>
              <div className="mt-3 h-1 rounded-full bg-primary/15 overflow-hidden"><div className="h-full rounded-full bg-primary w-[86%]" /></div>
            </motion.div>
          </div>
        </div>

        {/* Bottom stat strip */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8 }} className="mt-16 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 py-6 md:py-8 border-t border-white/10">
          <StatCounter target={1200} suffix="+" label="Happy customers" />
          <StatCounter target={4287} label="Meals this week" />
          <StatCounter target={13} label="DFW cities served" />
          <StatCounter target={49} label="Google rating ×10" />
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- MARQUEE ---------- */

function TrustMarquee() {
  const items = [
    { icon: Truck, label: 'Free Delivery Across DFW' },
    { icon: Leaf, label: 'Zero Preservatives' },
    { icon: ChefHat, label: 'Chef-Prepared Daily' },
    { icon: Timer, label: 'Ready in 3 Minutes' },
    { icon: Shield, label: 'Cancel Anytime' },
    { icon: Stethoscope, label: 'Dietitian Approved' },
    { icon: Salad, label: 'Real, Whole Ingredients' }
  ]
  return (
    <section className="border-y border-cream bg-white">
      <div className="container overflow-hidden py-5">
        <div className="flex gap-12 animate-marquee whitespace-nowrap scroll-fade" style={{ width: 'max-content' }}>
          {[...items, ...items, ...items].map((it, i) => (
            <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-olive-deep/70 shrink-0">
              <it.icon className="h-4 w-4 text-primary" /> {it.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- MENU ---------- */

function MealCard({ m, i, isFav, onFav, onAdd }) {
  const ingredients = INGREDIENTS_MAP[m.id] || []
  return (
    <motion.article {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.05 }}>
      <div className="group relative rounded-3xl bg-white overflow-hidden shadow-[0_1px_3px_rgba(31,41,25,0.06)] hover:shadow-[0_25px_60px_-20px_rgba(31,41,25,0.25)] transition-all duration-500 h-full flex flex-col">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          {/* badges */}
          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 max-w-[70%]">
            {m.tags?.slice(0,2).map(t => (
              <span key={t} className="glass rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-olive-deep">{t}</span>
            ))}
          </div>
          {/* favorite */}
          <button onClick={() => onFav(m.id)} aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'} className="absolute top-3 right-3 h-9 w-9 rounded-full glass flex items-center justify-center hover:scale-105 transition">
            <Heart className={`h-4 w-4 transition ${isFav ? 'fill-terracotta text-terracotta' : 'text-olive-deep'}`} />
          </button>
          {/* price */}
          <div className="absolute bottom-3 right-3 glass rounded-full px-3 py-1 text-sm font-bold text-olive-deep">${Number(m.price).toFixed(2)}</div>
          {/* ingredients reveal */}
          {ingredients.length > 0 && (
            <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-olive-deep/95 text-white p-4 backdrop-blur-md">
              <div className="text-[10px] uppercase tracking-widest text-white/60 mb-1.5">Real ingredients</div>
              <div className="flex flex-wrap gap-1">
                {ingredients.map(ing => (
                  <span key={ing} className="text-[11px] px-2 py-0.5 rounded-full bg-white/10">{ing}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-serif text-lg font-semibold leading-tight tracking-tight mb-1.5 text-olive-deep">{m.name}</h3>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">{m.description}</p>
          <div className="grid grid-cols-4 gap-1 mb-4 mt-auto">
            {[
              { l: 'Cal',     v: m.calories },
              { l: 'Protein', v: m.protein + 'g' },
              { l: 'Carbs',   v: m.carbs + 'g' },
              { l: 'Fat',     v: m.fat + 'g' }
            ].map(x => (
              <div key={x.l} className="py-1.5 rounded-lg bg-cream text-center">
                <div className="font-semibold text-sm text-olive-deep tabular-nums">{x.v}</div>
                <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{x.l}</div>
              </div>
            ))}
          </div>
          <Button onClick={() => onAdd(m)} className="w-full rounded-full bg-olive-deep hover:bg-primary text-white transition h-10 text-sm font-semibold group/btn">
            Add to plan
            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
          </Button>
        </div>
      </div>
    </motion.article>
  )
}

function MenuSection({ meals, onSubscribe }) {
  const [cat, setCat] = useState('All')
  const [favs, toggleFav] = useFavorites()
  const filtered = useMemo(() => cat === 'All' ? meals : meals.filter(m => m.category === cat || m.tags?.includes(cat)), [cat, meals])
  return (
    <section id="menu" className="py-24 md:py-32 bg-background scroll-mt-24" aria-labelledby="menu-h">
      <div className="container">
        <motion.header {...fadeUp} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3">
              <Utensils className="h-3.5 w-3.5" /> This Week&apos;s Menu
            </div>
            <h2 id="menu-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance text-olive-deep">
              Chef-crafted meals,<br /><span className="italic text-primary">dialed for your macros.</span>
            </h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-xl">Fresh ingredients, portion-perfect. Every dish is built to hit protein, fiber, and flavor — without a hint of preservative.</p>
          </div>
        </motion.header>

        <div className="flex flex-wrap gap-2 mb-10" role="tablist">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)} role="tab" aria-selected={cat===c} className={`px-4 py-2 rounded-full text-sm font-medium transition ${cat===c ? 'bg-olive-deep text-white shadow-md' : 'bg-white text-olive-deep hover:bg-cream border border-cream'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {filtered.map((m, i) => (
            <MealCard key={m.id} m={m} i={i} isFav={favs.has(m.id)} onFav={toggleFav} onAdd={onSubscribe} />
          ))}
        </div>

        <motion.div {...fadeUp} className="mt-14 text-center">
          <Button size="lg" onClick={() => onSubscribe(null)} className="rounded-full bg-olive-deep hover:bg-primary text-white h-13 px-8 font-semibold">
            Build my plan <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">Menu rotates weekly · 30-day satisfaction guarantee</p>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- WHY US ---------- */

function WhyUs() {
  const items = [
    { icon: ChefHat, title: 'Chef prepared',        desc: 'Cooked in our DFW kitchen by career chefs — not by a factory line.' },
    { icon: Salad, title: 'Real, fresh ingredients',desc: 'Whole foods sourced weekly. No preservatives, no fillers, no shortcuts.' },
    { icon: Truck, title: 'Weekly delivery',       desc: 'Sunday and Wednesday drops. Refrigerated vans. Free across DFW.' },
    { icon: Flame, title: 'High protein',           desc: '35–50g of protein per meal to fuel training, focus, and recovery.' },
    { icon: TrendingUp, title: 'Custom macros',     desc: 'Fat loss, maintenance, or muscle gain — plans matched to your goal.' },
    { icon: PiggyBank, title: 'Genuinely affordable', desc: 'From $11.63 a meal — less than the average DFW lunch, no cooking required.' },
    { icon: Stethoscope, title: 'Nutritionist approved', desc: 'Every meal reviewed by a registered dietitian for balance and quality.' }
  ]
  return (
    <section id="why" className="py-24 md:py-32 bg-cream-soft scroll-mt-24" aria-labelledby="why-h">
      <div className="container">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3"><Award className="h-3.5 w-3.5" /> Why Balanced Meal</div>
          <h2 id="why-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance text-olive-deep">Everything you’d cook, <span className="italic text-primary">without the cooking.</span></h2>
        </motion.div>

        <motion.div initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((it, i) => (
            <motion.div key={it.title} variants={fadeUp} className={`${i === 0 ? 'lg:col-span-2 lg:row-span-1 bg-olive-deep text-white' : 'bg-white'} group rounded-3xl p-6 md:p-7 shadow-[0_1px_3px_rgba(31,41,25,0.05)] hover:shadow-[0_20px_50px_-20px_rgba(31,41,25,0.2)] hover:-translate-y-1 transition-all duration-500 border border-cream`}>
              <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-4 ${i===0 ? 'bg-primary/25' : 'bg-primary/10 text-primary'}`}>
                <it.icon className={`h-6 w-6 ${i===0 ? 'text-white' : ''}`} />
              </div>
              <h3 className={`font-serif text-xl md:text-2xl font-semibold mb-1.5 ${i===0 ? '' : 'text-olive-deep'}`}>{it.title}</h3>
              <p className={`text-sm leading-relaxed ${i===0 ? 'text-white/75' : 'text-muted-foreground'}`}>{it.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- HOW ---------- */

function How({ onCTA }) {
  const steps = [
    { n: '01', title: 'Choose your plan', desc: 'Pick 6, 12, 18 or 24 meals per week. Tell us your goal.', icon: Utensils },
    { n: '02', title: 'We cook, we care',  desc: 'Our chefs cook every meal fresh, portion it, and pack it.', icon: ChefHat },
    { n: '03', title: 'We deliver',        desc: 'Free refrigerated delivery to your DFW door — twice a week.', icon: Truck }
  ]
  return (
    <section id="how" className="py-24 md:py-32 bg-background scroll-mt-24" aria-labelledby="how-h">
      <div className="container">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3"><Sparkles className="h-3.5 w-3.5" /> How It Works</div>
          <h2 id="how-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance text-olive-deep">Right fuel. <span className="italic text-primary">Zero hassle.</span></h2>
        </motion.div>

        <div className="relative">
          {/* connecting line */}
          <div className="hidden lg:block absolute top-24 left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden="true" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {steps.map((s, i) => (
              <motion.div key={s.n} {...fadeUp} transition={{ ...fadeUp.transition, delay: i*0.12 }} className="relative">
                <div className="rounded-3xl bg-white p-8 border border-cream shadow-[0_1px_3px_rgba(31,41,25,0.04)] hover:shadow-[0_20px_50px_-20px_rgba(31,41,25,0.2)] transition-shadow duration-500">
                  <div className="flex items-center justify-between mb-6">
                    <div className="relative">
                      <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center ring-8 ring-cream"><s.icon className="h-6 w-6" /></div>
                    </div>
                    <div className="font-serif text-6xl font-semibold text-primary/15 tabular-nums">{s.n}</div>
                  </div>
                  <h3 className="font-serif text-2xl font-semibold text-olive-deep mb-2">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div {...fadeUp} className="mt-14 text-center">
          <Button size="lg" onClick={onCTA} className="rounded-full bg-olive-deep hover:bg-primary text-white h-13 px-8 font-semibold">Start in under 2 minutes <ArrowRight className="ml-1 h-4 w-4" /></Button>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- PLANS ---------- */

function Plans({ plans, onSubscribe }) {
  const [billing, setBilling] = useState('weekly') // 'weekly' | 'monthly'
  return (
    <section id="plans" className="py-24 md:py-32 relative overflow-hidden bg-olive-deep text-white scroll-mt-24" aria-labelledby="plans-h">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(83,108,64,0.35),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(221,232,185,0.12),transparent_50%)]" aria-hidden="true" />
      <div className="container relative">
        <motion.div {...fadeUp} className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] mb-3" style={{color:'#dde8b9'}}><Zap className="h-3.5 w-3.5" /> Weekly Subscription Plans</div>
          <h2 id="plans-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance">Pick your plan. <span className="italic" style={{color:'#dde8b9'}}>Skip the guesswork.</span></h2>
          <p className="mt-4 text-white/70 text-lg">Pause, skip, or upgrade any week. More meals → lower price per meal.</p>

          <div className="inline-flex mt-8 rounded-full glass-dark p-1 border border-white/10" role="tablist">
            {[{v:'weekly',l:'Weekly'},{v:'monthly',l:'Monthly (save 8%)'}].map(o => (
              <button key={o.v} onClick={() => setBilling(o.v)} role="tab" aria-selected={billing===o.v} className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${billing===o.v ? 'bg-white text-olive-deep' : 'text-white/70 hover:text-white'}`}>{o.l}</button>
            ))}
          </div>
        </motion.div>

        <motion.div initial="initial" whileInView="whileInView" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map(p => {
            const featured = p.tag === 'Popular'
            const monthly = billing === 'monthly'
            const weekly = monthly ? p.weekly * 0.92 : p.weekly
            const displayed = monthly ? weekly * 4 : weekly
            const per = monthly ? (weekly * 4) / (p.meals * 4) : (weekly / p.meals)
            return (
              <motion.div key={p.id} variants={fadeUp}>
                <div className={`relative rounded-3xl p-7 h-full flex flex-col ${featured ? 'text-white shadow-2xl scale-[1.02]' : 'glass-dark text-white'}`} style={featured ? { background:'linear-gradient(135deg,#6f8a52,#536c40 55%,#3d5230)', boxShadow:'0 25px 60px -12px rgba(83,108,64,0.5)' } : undefined}>
                  {featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow" style={{ background:'#efe3c8', color:'#3d5230' }}>Most Popular</div>
                  )}
                  <div className="text-xs font-semibold uppercase tracking-[0.22em] opacity-80 mb-2">{p.tag}</div>
                  <div className="font-serif text-5xl font-semibold mb-1 tabular-nums">{p.meals}</div>
                  <div className="text-sm opacity-80 mb-6">meals per week</div>
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif text-4xl font-semibold tabular-nums">${displayed.toFixed(0)}</span>
                      <span className="text-sm opacity-70">/{monthly ? 'mo' : 'wk'}</span>
                    </div>
                    <div className="text-xs opacity-70 mt-1">${per.toFixed(2)} per meal {monthly && <span className="text-[#dde8b9] font-semibold">· save 8%</span>}</div>
                  </div>
                  <p className="text-sm opacity-85 mb-6 flex-1">{p.desc}</p>
                  <ul className="space-y-2 mb-6 text-sm">
                    {['Free DFW delivery','Pause or skip any week','Rotating weekly menu','Cancel anytime'].map(f => (
                      <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" /> {f}</li>
                    ))}
                  </ul>
                  <Button onClick={() => onSubscribe(null, p)} className={`w-full rounded-full h-11 font-semibold ${featured ? 'bg-white text-olive-deep hover:bg-white/90' : 'bg-white text-olive-deep hover:bg-white/90'}`}>
                    Choose {p.meals} meals
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div {...fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-white/70">
          <div className="inline-flex items-center gap-2"><Shield className="h-4 w-4 text-[#dde8b9]" /> 30-day satisfaction guarantee</div>
          <div className="inline-flex items-center gap-2"><PackageCheck className="h-4 w-4 text-[#dde8b9]" /> Skip a week, no questions asked</div>
          <div className="inline-flex items-center gap-2"><Users className="h-4 w-4 text-[#dde8b9]" /> Trusted by 1,200+ DFW customers</div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- MACRO CALC ---------- */

function MacroCalculator({ onSubscribe }) {
  const [form, setForm] = useState({ age: 30, sex: 'male', weight: 75, height: 175, activity: 'moderate', goal: 'maintain' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const calc = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/macro', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setResult(data)
    } catch (e) { toast.error('Please check your inputs') }
    finally { setLoading(false) }
  }
  return (
    <section id="calculator" className="py-24 md:py-32 bg-gradient-to-br from-cream-soft via-background to-cream scroll-mt-24" aria-labelledby="macro-h">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3"><TrendingUp className="h-3.5 w-3.5" /> AI Macro Calculator</div>
            <h2 id="macro-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance text-olive-deep mb-5">Know your macros. <span className="italic text-primary">We’ll match them.</span></h2>
            <p className="text-muted-foreground text-lg mb-8">Tell us your goal and we’ll instantly calculate your daily calories, protein, carbs, and fat — then recommend the perfect plan.</p>
            <div className="rounded-3xl bg-white shadow-[0_20px_60px_-20px_rgba(31,41,25,0.15)] border border-cream p-6 md:p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground">Sex</Label>
                  <Select value={form.sex} onValueChange={v => setForm(f => ({...f, sex: v}))}>
                    <SelectTrigger className="mt-1.5 h-11 rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem></SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground" htmlFor="age">Age</Label>
                  <Input id="age" type="number" value={form.age} onChange={e => setForm(f => ({...f, age: e.target.value}))} className="mt-1.5 h-11 rounded-xl" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground mb-2"><span>Weight</span><span className="font-semibold text-foreground tabular-nums">{form.weight} kg</span></div>
                <Slider value={[form.weight]} min={40} max={150} step={1} onValueChange={([v]) => setForm(f => ({...f, weight: v}))} aria-label="Weight in kilograms" />
              </div>
              <div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground mb-2"><span>Height</span><span className="font-semibold text-foreground tabular-nums">{form.height} cm</span></div>
                <Slider value={[form.height]} min={140} max={210} step={1} onValueChange={([v]) => setForm(f => ({...f, height: v}))} aria-label="Height in centimeters" />
              </div>
              <div>
                <Label className="text-xs uppercase tracking-widest text-muted-foreground">Activity Level</Label>
                <Select value={form.activity} onValueChange={v => setForm(f => ({...f, activity: v}))}>
                  <SelectTrigger className="mt-1.5 h-11 rounded-xl"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (desk job)</SelectItem>
                    <SelectItem value="light">Light (1–3 workouts/wk)</SelectItem>
                    <SelectItem value="moderate">Moderate (3–5 workouts/wk)</SelectItem>
                    <SelectItem value="active">Active (6–7 workouts/wk)</SelectItem>
                    <SelectItem value="athlete">Athlete (2x daily)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">Your Goal</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[{v:'loss',l:'Fat Loss'},{v:'maintain',l:'Maintain'},{v:'gain',l:'Muscle Gain'}].map(o => (
                    <button key={o.v} onClick={() => setForm(f => ({...f, goal: o.v}))} aria-pressed={form.goal === o.v} className={`h-11 rounded-xl border text-sm font-medium transition ${form.goal === o.v ? 'bg-olive-deep text-white border-olive-deep' : 'bg-white hover:border-primary/50'}`}>{o.l}</button>
                  ))}
                </div>
              </div>
              <Button onClick={calc} disabled={loading} className="w-full h-12 rounded-full bg-primary hover:bg-[#3d5230] text-white font-semibold">
                {loading ? 'Calculating…' : 'Calculate my macros'} <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div key="res" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-olive-deep text-white p-8 md:p-10 shadow-2xl">
                  <div className="text-xs uppercase tracking-[0.22em] mb-2" style={{color:'#dde8b9'}}>Your daily targets</div>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-serif text-6xl md:text-7xl font-semibold tabular-nums">{result.calories}</span>
                    <span className="text-white/60">kcal / day</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {[
                      { l:'Protein', v: result.protein+'g', c:'linear-gradient(90deg,#dde8b9,#6f8a52)' },
                      { l:'Carbs',   v: result.carbs+'g',   c:'linear-gradient(90deg,#efe3c8,#b09f91)' },
                      { l:'Fat',     v: result.fat+'g',     c:'linear-gradient(90deg,#a9746e,#8a5a55)' }
                    ].map(m => (
                      <div key={m.l} className="rounded-2xl bg-white/5 p-4">
                        <div className="h-1 w-8 rounded-full mb-3" style={{ background: m.c }} />
                        <div className="font-serif text-2xl font-semibold tabular-nums">{m.v}</div>
                        <div className="text-xs text-white/60 uppercase tracking-wider">{m.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl p-6 text-white" style={{ background:'linear-gradient(135deg,#6f8a52,#536c40,#3d5230)' }}>
                    <div className="text-xs uppercase tracking-widest opacity-80 mb-1">Recommended plan</div>
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-serif text-3xl font-semibold">{result.recommendedPlan} meals / week</div>
                        <div className="text-sm opacity-90">Perfectly matched to your goal</div>
                      </div>
                      <Button onClick={() => onSubscribe(null, { meals: result.recommendedPlan })} className="bg-white text-olive-deep hover:bg-white/90 rounded-full font-semibold shrink-0">
                        Start plan <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="aspect-[4/5] rounded-3xl overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1543352632-5a4b24e4d2a6?w=1200&q=85&auto=format&fit=crop" alt="Healthy meal prep in glass containers" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ background:'linear-gradient(to top right, rgba(31,41,25,0.75), transparent)' }} />
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="font-serif text-3xl font-semibold mb-2">Precision nutrition.</div>
                    <div className="text-white/80">Fill in your details and we&apos;ll match a plan to your body and goal in seconds.</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- DELIVERY ---------- */

function Delivery() {
  return (
    <section id="delivery" className="py-24 md:py-32 bg-background scroll-mt-24" aria-labelledby="delivery-h">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp}>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3"><MapPin className="h-3.5 w-3.5" /> DFW Delivery</div>
            <h2 id="delivery-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance text-olive-deep mb-5">Delivering fresh across <span className="italic text-primary">all of DFW.</span></h2>
            <p className="text-muted-foreground text-lg mb-8">Free weekly delivery to 13 cities. Refrigerated vans. Contactless drop-off every Sunday &amp; Wednesday.</p>
            <div className="flex flex-wrap gap-2">
              {DELIVERY_AREAS.map(a => (
                <div key={a} className="px-4 py-2 rounded-full bg-white border border-cream text-sm font-medium hover:border-primary hover:text-primary hover:-translate-y-0.5 transition cursor-default">
                  <MapPin className="inline h-3.5 w-3.5 mr-1 text-primary" /> {a}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeUp} className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent z-10 pointer-events-none" />
            <iframe title="DFW Coverage Map" src="https://www.google.com/maps?q=Dallas-Fort+Worth&output=embed" className="w-full h-full border-0 grayscale-[20%]" loading="lazy" />
            <div className="absolute top-4 left-4 glass rounded-2xl p-4 shadow-lg z-20">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Live Coverage</div>
                  <div className="font-semibold text-sm text-olive-deep">13 cities · Free delivery</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ---------- TESTIMONIALS ---------- */

function Testimonials() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-olive-deep text-white relative overflow-hidden scroll-mt-24" aria-labelledby="reviews-h">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(83,108,64,0.28),transparent_60%)]" aria-hidden="true" />
      <div className="container relative">
        <motion.div {...fadeUp} className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] mb-3" style={{color:'#dde8b9'}}><Heart className="h-3.5 w-3.5" /> Loved Across DFW</div>
            <h2 id="reviews-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance">Real results. <span className="italic" style={{color:'#dde8b9'}}>Real people.</span></h2>
          </div>
          <div className="flex items-center gap-6">
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_,i) => <Star key={i} className="h-5 w-5" style={{color:'#efe3c8',fill:'#efe3c8'}} />)}
              </div>
              <div className="text-sm text-white/70">4.9 average · 1,200+ reviews</div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure key={i} {...fadeUp} transition={{ ...fadeUp.transition, delay: i*0.08 }}>
              <div className="glass-dark rounded-3xl p-6 h-full flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_,j) => <Star key={j} className="h-4 w-4" style={{color:'#efe3c8',fill:'#efe3c8'}} />)}
                </div>
                <blockquote className="text-white/90 leading-relaxed mb-6 flex-1">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="flex items-center gap-3">
                  <img src={t.avatar} alt="" className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-white/60">{t.role}</div>
                  </div>
                </figcaption>
              </div>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */

function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="py-24 md:py-32 bg-cream-soft scroll-mt-24" aria-labelledby="faq-h">
      <div className="container max-w-4xl">
        <motion.div {...fadeUp} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3">FAQ</div>
          <h2 id="faq-h" className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance text-olive-deep">Questions, <span className="italic text-primary">answered.</span></h2>
        </motion.div>
        <motion.ul {...fadeUp} className="space-y-3">
          {FAQ_ITEMS.map((item, i) => {
            const isOpen = open === i
            return (
              <li key={i} className="rounded-2xl bg-white border border-cream overflow-hidden">
                <button onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen} className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-cream-soft transition">
                  <span className="font-semibold text-olive-deep text-base md:text-lg">{item.q}</span>
                  <span className={`h-8 w-8 rounded-full flex items-center justify-center transition ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-cream text-olive-deep'}`}>
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.3, ease: [0.22,1,0.36,1] }} className="overflow-hidden">
                      <div className="px-6 pb-6 text-muted-foreground leading-relaxed">{item.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}

/* ---------- FINAL CTA ---------- */

function FinalCTA({ onCTA }) {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <motion.div {...fadeUp} className="relative rounded-[2.5rem] overflow-hidden p-10 md:p-20 text-white shadow-2xl" style={{ background:'linear-gradient(135deg,#6f8a52,#536c40 50%,#3d5230)' }}>
          <div className="absolute inset-0 opacity-25 mix-blend-overlay" aria-hidden="true">
            <img src="https://images.pexels.com/photos/1591226/pexels-photo-1591226.jpeg?w=1800&q=85" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-balance mb-5">
              Right fuel,<br /><span className="italic">right on time.</span>
            </h2>
            <p className="text-white/90 text-lg mb-8">Join 1,200+ DFW customers eating better without lifting a spatula. Your first delivery ships in 3 days.</p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={onCTA} className="bg-white text-olive-deep hover:bg-white/90 rounded-full h-14 px-8 text-base font-semibold">Start your subscription <ArrowRight className="ml-1 h-5 w-5" /></Button>
              <Button size="lg" variant="outline" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white/10 border-white/40 text-white hover:bg-white hover:text-olive-deep rounded-full h-14 px-8 text-base font-semibold">Browse menu</Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------- FOOTER ---------- */

function Footer() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (!email) return
    try {
      await fetch('/api/waitlist', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, name: 'newsletter' }) })
      setSubmitted(true); setEmail('')
      toast.success('You’re on the list. Watch your inbox for this week’s menu.')
    } catch { toast.error('Something went wrong') }
  }
  return (
    <footer className="bg-olive-deep text-white/80 pt-16 pb-8">
      <div className="container">
        <div className="grid md:grid-cols-12 gap-10 mb-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-14 w-14 rounded-2xl bg-cream-soft flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.15)]">
                <BrandMark className="h-11 w-11" />
              </div>
              <div className="leading-none">
                <div className="font-serif text-xl font-semibold text-cream"><span className="italic">b</span>alanced <span className="italic">meal</span></div>
                <div className="text-[9px] uppercase tracking-[0.28em] text-cream/60 mt-1.5 font-medium">Right Fuel For The Body</div>
              </div>
            </div>
            <p className="text-sm max-w-md leading-relaxed text-white/70">Chef-crafted, macro-balanced meals delivered fresh across Dallas-Fort Worth. Real ingredients. Real cooking. Right on time.</p>
            <form onSubmit={submit} className="mt-6 flex gap-2 max-w-sm" aria-label="Newsletter signup">
              <Input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" aria-label="Email address" className="h-11 rounded-full bg-white/10 border-white/15 text-white placeholder:text-white/40 focus-visible:ring-white/30" />
              <Button type="submit" className="h-11 rounded-full bg-primary hover:bg-[#3d5230] px-5 font-semibold whitespace-nowrap">{submitted ? 'Thanks!' : 'Get menu'}</Button>
            </form>
            <p className="text-[11px] text-white/50 mt-2">Get next week’s menu + $20 off your first box. Unsubscribe anytime.</p>
          </div>
          <div className="md:col-span-2">
            <div className="font-semibold text-white mb-4 text-xs uppercase tracking-[0.22em]">Menu</div>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white transition" href="#menu">Weekly menu</a></li>
              <li><a className="hover:text-white transition" href="#plans">Plans</a></li>
              <li><a className="hover:text-white transition" href="#calculator">Macro calculator</a></li>
              <li><a className="hover:text-white transition" href="#delivery">Delivery areas</a></li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <div className="font-semibold text-white mb-4 text-xs uppercase tracking-[0.22em]">Company</div>
            <ul className="space-y-2 text-sm">
              <li><a className="hover:text-white transition" href="#why">Why us</a></li>
              <li><a className="hover:text-white transition" href="#reviews">Reviews</a></li>
              <li><a className="hover:text-white transition" href="#faq">FAQ</a></li>
              <li><a className="hover:text-white transition" href="/dashboard">My account</a></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <div className="font-semibold text-white mb-4 text-xs uppercase tracking-[0.22em]">Contact</div>
            <ul className="space-y-2 text-sm">
              <li>Dallas, TX · USA</li>
              <li><a href="mailto:hello@balancedmeal.com" className="hover:text-white">hello@balancedmeal.com</a></li>
              <li><a href="tel:+14690000000" className="hover:text-white">+1 (469) 000-0000</a></li>
            </ul>
            <div className="flex gap-2 mt-4">
              <a href="#" aria-label="Instagram" className="h-9 w-9 rounded-full glass-dark flex items-center justify-center hover:bg-primary transition"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <div>&copy; {new Date().getFullYear()} Balanced Meal &middot; Dallas-Fort Worth, Texas.</div>
          <div className="flex gap-5"><a className="hover:text-white" href="#">Privacy</a><a className="hover:text-white" href="#">Terms</a><a className="hover:text-white" href="#faq">FAQ</a></div>
        </div>
      </div>
    </footer>
  )
}

/* ---------- SUBSCRIBE DIALOG ---------- */

function SubscribeDialog({ open, onOpenChange, initialPlan, initialMeal }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ email: '', name: '', zip: '', plan: initialPlan?.meals || 12, goal: 'maintain' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  useEffect(() => {
    if (open) { setStep(1); setSubmitted(false); setForm(f => ({ ...f, plan: initialPlan?.meals || 12 })) }
  }, [open, initialPlan])
  const submit = async () => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/waitlist', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...form, meals: initialMeal ? [initialMeal.id] : [] }) })
      if (!res.ok) throw new Error('failed')
      setSubmitted(true)
      toast.success('You&apos;re on the list! We’ll be in touch shortly.')
    } catch { toast.error('Something went wrong. Try again.') }
    finally { setSubmitting(false) }
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden rounded-3xl">
        {!submitted ? (
          <>
            <div className="relative h-32" style={{ background:'linear-gradient(135deg,#6f8a52,#536c40,#3d5230)' }}>
              <div className="absolute inset-0 opacity-25"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80" className="w-full h-full object-cover" alt="" /></div>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <div className="text-xs uppercase tracking-widest opacity-90">Step {step} of 2</div>
                <div className="font-serif text-2xl font-semibold">{step === 1 ? 'Reserve your plan' : 'Where should we deliver?'}</div>
              </div>
            </div>
            <div className="p-6 space-y-4">
              {step === 1 && (
                <>
                  <div>
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">Meals per week</Label>
                    <div className="grid grid-cols-4 gap-2 mt-2">
                      {[6,12,18,24].map(n => (
                        <button key={n} onClick={() => setForm(f => ({...f, plan: n}))} className={`h-14 rounded-xl border font-semibold transition ${form.plan===n ? 'bg-olive-deep text-white border-olive-deep' : 'bg-white hover:border-primary/50'}`}>{n}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">Your goal</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {[{v:'loss',l:'Fat Loss'},{v:'maintain',l:'Maintain'},{v:'gain',l:'Muscle Gain'}].map(o => (
                        <button key={o.v} onClick={() => setForm(f => ({...f, goal: o.v}))} className={`h-11 rounded-xl border text-sm font-medium transition ${form.goal===o.v ? 'bg-olive-deep text-white border-olive-deep' : 'bg-white hover:border-primary/50'}`}>{o.l}</button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <div>
                    <Label htmlFor="sd-name">Full Name</Label>
                    <Input id="sd-name" value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Alex Johnson" className="mt-1.5 h-11 rounded-xl" />
                  </div>
                  <div>
                    <Label htmlFor="sd-email">Email</Label>
                    <Input id="sd-email" type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="you@email.com" className="mt-1.5 h-11 rounded-xl" />
                  </div>
                  <div>
                    <Label htmlFor="sd-zip">DFW Zip Code</Label>
                    <Input id="sd-zip" value={form.zip} onChange={e => setForm(f => ({...f, zip: e.target.value}))} placeholder="75201" className="mt-1.5 h-11 rounded-xl" />
                  </div>
                </>
              )}
            </div>
            <DialogFooter className="px-6 pb-6 gap-2">
              {step === 2 && <Button variant="outline" onClick={() => setStep(1)} className="rounded-full">Back</Button>}
              {step === 1 ? (
                <Button onClick={() => setStep(2)} className="rounded-full bg-primary hover:bg-[#3d5230] text-white flex-1">Continue <ArrowRight className="ml-1 h-4 w-4" /></Button>
              ) : (
                <Button onClick={submit} disabled={submitting || !form.email || !form.zip} className="rounded-full bg-primary hover:bg-[#3d5230] text-white flex-1">
                  {submitting ? 'Reserving…' : 'Reserve my plan'}
                </Button>
              )}
            </DialogFooter>
          </>
        ) : (
          <div className="p-10 text-center">
            <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-2 text-olive-deep">You&apos;re in!</h3>
            <p className="text-muted-foreground mb-6">We just reserved your {form.plan}-meal plan. Our team will reach out within 24 hours to schedule your first DFW delivery.</p>
            <Button onClick={() => onOpenChange(false)} className="rounded-full bg-olive-deep text-white">Awesome, thanks!</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

/* ---------- ROOT ---------- */

export default function Landing({ meals: initialMeals, plans }) {
  const [meals, setMeals] = useState(initialMeals || [])
  const [dialog, setDialog] = useState({ open: false, meal: null, plan: null })

  useEffect(() => {
    if (!initialMeals || initialMeals.length === 0) {
      fetch('/api/meals').then(r => r.json()).then(d => setMeals(d.meals || []))
    }
  }, [initialMeals])

  const openSubscribe = useCallback((meal = null, plan = null) => setDialog({ open: true, meal, plan }), [])
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" richColors />
      <Navbar onCTA={() => openSubscribe()} />
      <main id="main">
        <Hero onCTA={() => openSubscribe()} onMenu={() => scrollTo('menu')} />
        <TrustMarquee />
        <MenuSection meals={meals} onSubscribe={openSubscribe} />
        <WhyUs />
        <How onCTA={() => openSubscribe()} />
        <Plans plans={plans} onSubscribe={openSubscribe} />
        <MacroCalculator onSubscribe={openSubscribe} />
        <Delivery />
        <Testimonials />
        <FAQ />
        <FinalCTA onCTA={() => openSubscribe()} />
      </main>
      <Footer />
      <SubscribeDialog open={dialog.open} onOpenChange={(o) => setDialog(d => ({ ...d, open: o }))} initialPlan={dialog.plan} initialMeal={dialog.meal} />
    </div>
  )
}
