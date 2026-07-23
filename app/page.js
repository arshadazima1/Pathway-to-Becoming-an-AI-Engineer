'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Leaf, Flame, Beef, Dumbbell, Clock, Truck, Sparkles, Star,
  Check, ChevronRight, ArrowRight, MapPin, Utensils, Shield,
  Zap, Heart, TrendingUp, Play, Instagram, Menu as MenuIcon, X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { toast, Toaster } from 'sonner'
import { BrandMark, BrandLogo } from '@/components/brand'

const HERO_IMAGES = [
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1800&q=85&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1547592180-85f173990554?w=1800&q=85&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1712334562767-5d366d0c40d9?w=1800&q=85&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1668665771757-4d42737d295a?w=1800&q=85&auto=format&fit=crop'
]

const DELIVERY_AREAS = ['Dallas','Plano','Frisco','McKinney','Allen','Irving','Richardson','Garland','Carrollton','The Colony','Lewisville','Prosper','Celina']

const CATEGORIES = ['All','High Protein','Vegetarian','Seafood','Low Carb','Chef Signature']

const TESTIMONIALS = [
  { name: 'Marcus T.', role: 'Frisco • Lost 22 lbs', quote: 'Balanced Meal completely fixed my nutrition. The macros are dialed in and the food tastes like a chef made it — because it did.', rating: 5, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop&crop=faces' },
  { name: 'Priya S.', role: 'Plano • Busy Mom of 3', quote: 'I stopped meal prepping on Sundays. The kids love it, my energy is up, and I finally have my weekends back.', rating: 5, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop&crop=faces' },
  { name: 'Jordan K.', role: 'Dallas • Bodybuilder', quote: 'The 24-meal plan is a game changer. Hitting 200g protein daily without cooking or thinking about it.', rating: 5, avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200&q=80&auto=format&fit=crop&crop=faces' },
  { name: 'Elena R.', role: 'McKinney • Type-2 Diabetic', quote: 'My A1C dropped from 7.8 to 6.1 in four months. The portion control and quality is unreal.', rating: 5, avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop&crop=faces' }
]

function Nav({ onCTA }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? 'glass shadow-sm' : 'bg-transparent'}`}>
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#top" className="flex items-center gap-2.5 group">
          <BrandMark className="h-10 w-10 group-hover:scale-105 transition drop-shadow-sm" />
          <div className="leading-tight">
            <div className="font-serif text-xl font-semibold tracking-tight text-olive-deep"><span className="italic">b</span>alanced <span className="italic">meal</span></div>
            <div className="text-[9px] uppercase tracking-[0.28em] text-olive/70 -mt-0.5">Right Fuel For The Body</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
          <a href="#menu" className="hover:text-primary transition">Weekly Menu</a>
          <a href="#plans" className="hover:text-primary transition">Plans</a>
          <a href="#how" className="hover:text-primary transition">How it Works</a>
          <a href="#calculator" className="hover:text-primary transition">Macro Calculator</a>
          <a href="#delivery" className="hover:text-primary transition">Delivery</a>
        </nav>
        <div className="hidden lg:flex items-center gap-3">
          <a href="/dashboard" className="text-sm font-medium hover:text-primary transition">Sign in</a>
          <Button onClick={onCTA} className="bg-foreground hover:bg-foreground/90 text-background rounded-full px-5 shadow-lg">
            Subscribe Now <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(v => !v)} aria-label="menu">
          {open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden glass border-t border-white/40">
            <div className="container py-6 flex flex-col gap-4 text-base font-medium">
              <a onClick={() => setOpen(false)} href="#menu">Weekly Menu</a>
              <a onClick={() => setOpen(false)} href="#plans">Plans</a>
              <a onClick={() => setOpen(false)} href="#how">How it Works</a>
              <a onClick={() => setOpen(false)} href="#calculator">Macro Calculator</a>
              <a onClick={() => setOpen(false)} href="#delivery">Delivery</a>
              <a onClick={() => setOpen(false)} href="/dashboard" className="text-primary">My Account →</a>
              <Button onClick={() => { setOpen(false); onCTA(); }} className="bg-foreground text-background rounded-full mt-2">Subscribe Now</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function Hero({ onCTA, onMenu }) {
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i+1) % HERO_IMAGES.length), 5000)
    return () => clearInterval(t)
  }, [])
  return (
    <section id="top" className="relative min-h-screen overflow-hidden bg-olive-deep">
      <AnimatePresence>
        <motion.div key={idx} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.6, ease: 'easeOut' }} className="absolute inset-0">
          <img src={HERO_IMAGES[idx]} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/40 to-black/60" />
          <div className="absolute inset-0" style={{background:'linear-gradient(to top, #1f2919, transparent, transparent)'}} />
        </motion.div>
      </AnimatePresence>

      <div className="relative container pt-32 pb-24 md:pt-40 md:pb-32 min-h-screen flex flex-col justify-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-2 glass-dark rounded-full px-4 py-1.5 mb-6 text-white/90 text-xs font-medium tracking-wider">
            <Sparkles className="h-3.5 w-3.5" style={{color:'#dde8b9'}} /> RIGHT FUEL FOR THE BODY · DELIVERED WEEKLY IN DFW
          </div>
          <h1 className="text-white font-serif text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight text-balance">
            Healthy Meals
            <br/>
            Delivered Across
            <br/>
            <span className="italic" style={{background:'linear-gradient(90deg,#dde8b9,#efe3c8,#dde8b9)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Dallas-Fort Worth</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-white/80 max-w-2xl leading-relaxed">
            Chef-crafted meals designed for busy professionals, fitness enthusiasts, and families who want nutritious food — without the hassle. High protein. Macro-friendly. Zero preservatives.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button size="lg" onClick={onMenu} className="bg-primary hover:bg-primary/90 text-white rounded-full h-14 px-8 text-base font-semibold shadow-2xl shadow-primary/30">
              View Weekly Menu <ChevronRight className="ml-1 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={onCTA} className="bg-white/10 border-white/30 text-white hover:bg-white hover:text-foreground backdrop-blur-md rounded-full h-14 px-8 text-base font-semibold">
              Subscribe Now
            </Button>
          </div>

          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 text-white/70 text-sm">
            <div className="flex items-center gap-2"><Check className="h-4 w-4" style={{color:'#dde8b9'}} /> Delivered fresh weekly</div>
            <div className="flex items-center gap-2"><Check className="h-4 w-4" style={{color:'#dde8b9'}} /> No preservatives</div>
            <div className="flex items-center gap-2"><Check className="h-4 w-4" style={{color:'#dde8b9'}} /> Pause or cancel anytime</div>
          </div>
        </motion.div>

        {/* Floating stat cards */}
        <div className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4">
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="glass-dark rounded-2xl p-4 text-white w-56 animate-float">
            <div className="flex items-center gap-2 mb-1"><Dumbbell className="h-4 w-4" style={{color:'#dde8b9'}} /><span className="text-xs uppercase tracking-wider text-white/60">This Week</span></div>
            <div className="font-serif text-2xl font-semibold">4,200+ meals</div>
            <div className="text-xs text-white/60">delivered across DFW</div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8 }} className="glass-dark rounded-2xl p-4 text-white w-56 animate-float" style={{ animationDelay: '2s' }}>
            <div className="flex items-center gap-2 mb-1"><Star className="h-4 w-4" style={{color:'#efe3c8',fill:'#efe3c8'}} /><span className="text-xs uppercase tracking-wider text-white/60">Customer Rating</span></div>
            <div className="font-serif text-2xl font-semibold">4.9 / 5.0</div>
            <div className="text-xs text-white/60">1,200+ verified reviews</div>
          </motion.div>
        </div>

        {/* Slide dots */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
          {HERO_IMAGES.map((_,i) => (
            <button key={i} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-all ${i===idx ? 'w-8 bg-white' : 'w-1.5 bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TrustBar() {
  const items = [
    { icon: Truck, label: 'Free Delivery Across DFW' },
    { icon: Leaf, label: 'Zero Preservatives' },
    { icon: Dumbbell, label: 'Macro-Balanced' },
    { icon: Clock, label: 'Ready in 3 Minutes' },
    { icon: Shield, label: 'Cancel Anytime' },
    { icon: Heart, label: 'Dietitian Approved' },
  ]
  return (
    <section className="border-y bg-white">
      <div className="container overflow-hidden py-6">
        <div className="flex gap-12 animate-marquee whitespace-nowrap scroll-fade">
          {[...items, ...items, ...items].map((it, i) => (
            <div key={i} className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground shrink-0">
              <it.icon className="h-4 w-4 text-primary" /> {it.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MenuSection({ meals, onSubscribe }) {
  const [cat, setCat] = useState('All')
  const filtered = useMemo(() => cat === 'All' ? meals : meals.filter(m => m.category === cat || m.tags?.includes(cat)), [cat, meals])
  return (
    <section id="menu" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-3">
              <Utensils className="h-3.5 w-3.5" /> This Week's Menu · Rotating Weekly
            </div>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance">
              Chef-crafted meals, <span className="italic text-primary">dialed for your macros</span>.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">Fresh ingredients, portion controlled, portion-perfect. Every dish is built to hit protein, fiber, and flavor without a hint of preservative.</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition border ${cat===c ? 'bg-foreground text-background border-foreground' : 'bg-white text-foreground border-border hover:border-foreground/40'}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ delay: i * 0.05, duration: 0.5 }}>
              <Card className="group overflow-hidden border-0 shadow-sm hover:shadow-2xl transition-all duration-500 rounded-3xl bg-white h-full">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img src={m.image} alt={m.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {m.tags?.slice(0,2).map(t => (
                      <Badge key={t} className="glass text-foreground border-white/50 font-medium text-[10px] uppercase tracking-wider">{t}</Badge>
                    ))}
                  </div>
                  <div className="absolute bottom-3 right-3 glass rounded-full px-3 py-1 text-xs font-bold text-foreground">
                    ${m.price.toFixed(2)}
                  </div>
                </div>
                <CardContent className="p-5">
                  <h3 className="font-serif text-lg font-semibold leading-snug tracking-tight mb-1.5">{m.name}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-4 leading-relaxed">{m.description}</p>
                  <div className="grid grid-cols-4 gap-1 mb-4 text-center">
                    {[
                      { l: 'Cal', v: m.calories },
                      { l: 'Protein', v: m.protein+'g' },
                      { l: 'Carbs', v: m.carbs+'g' },
                      { l: 'Fat', v: m.fat+'g' },
                    ].map(x => (
                      <div key={x.l} className="py-1.5 rounded-lg bg-muted/60">
                        <div className="font-semibold text-sm text-foreground">{x.v}</div>
                        <div className="text-[9px] uppercase tracking-wider text-muted-foreground">{x.l}</div>
                      </div>
                    ))}
                  </div>
                  <Button onClick={() => onSubscribe(m)} className="w-full rounded-full bg-foreground hover:bg-primary text-background transition h-10 text-sm font-semibold">
                    Add to Plan <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PlansSection({ plans, onSubscribe }) {
  return (
    <section id="plans" className="py-24 md:py-32 bg-olive-deep text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(83,108,64,0.35),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(221,232,185,0.12),transparent_50%)]" />
      <div className="container relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#dde8b9'}}>
            <Zap className="h-3.5 w-3.5" /> Weekly Subscription Plans
          </div>
          <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance text-white">
            Pick your plan. <span className="italic" style={{color:'#dde8b9'}}>Skip the guesswork.</span>
          </h2>
          <p className="mt-4 text-white/70 text-lg">Pause, skip, or upgrade any week. The more meals you get, the less you pay per meal.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((p, i) => {
            const featured = p.tag === 'Popular'
            return (
              <motion.div key={p.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*0.08 }}>
                <div className={`relative rounded-3xl p-7 h-full flex flex-col ${featured ? 'text-white shadow-2xl scale-[1.03]' : 'glass-dark text-white'}`} style={featured ? {background:'linear-gradient(135deg,#6f8a52,#536c40 55%,#3d5230)',boxShadow:'0 25px 50px -12px rgba(83,108,64,0.5)'} : undefined}>
                  {featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow" style={{background:'#efe3c8',color:'#3d5230'}}>Most Popular</div>
                  )}
                  <div className="text-xs font-semibold uppercase tracking-widest opacity-80 mb-2">{p.tag}</div>
                  <div className="font-serif text-5xl font-semibold mb-1">{p.meals}</div>
                  <div className="text-sm opacity-80 mb-6">meals per week</div>
                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="font-serif text-4xl font-semibold">${p.weekly}</span>
                      <span className="text-sm opacity-70">/week</span>
                    </div>
                    <div className="text-xs opacity-70 mt-1">${p.perMeal.toFixed(2)} per meal</div>
                  </div>
                  <p className="text-sm opacity-85 mb-6 flex-1">{p.desc}</p>
                  <ul className="space-y-2 mb-6 text-sm">
                    {['Free DFW delivery','Pause or skip any week','Rotating weekly menu','Cancel anytime'].map(f => (
                      <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 shrink-0" /> {f}</li>
                    ))}
                  </ul>
                  <Button onClick={() => onSubscribe(null, p)} className={`w-full rounded-full h-11 font-semibold ${featured ? 'bg-white text-foreground hover:bg-white/90' : 'bg-white text-foreground hover:bg-white/90'}`}>
                    Choose {p.meals} Meals
                  </Button>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function HowSection() {
  const steps = [
    { n: 1, title: 'Pick your plan', desc: 'Choose 6, 12, 18 or 24 meals per week.', icon: Utensils },
    { n: 2, title: 'Choose your meals', desc: 'Pick from our rotating chef-crafted weekly menu.', icon: Leaf },
    { n: 3, title: 'We cook & deliver', desc: 'Fresh, never frozen. Delivered to your DFW door.', icon: Truck },
    { n: 4, title: 'Heat & enjoy', desc: 'Ready in 3 minutes. Hit your macros. Repeat.', icon: Flame },
  ]
  return (
    <section id="how" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-3"><Sparkles className="h-3.5 w-3.5" /> How It Works</div>
          <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance">
            Right Fuel. <span className="italic text-primary">Zero Hassle.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, i) => (
            <motion.div key={s.n} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*0.1 }}>
              <div className="relative rounded-3xl bg-white border p-7 h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-500">
                <div className="flex items-center justify-between mb-6">
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <s.icon className="h-6 w-6" />
                  </div>
                  <div className="font-serif text-5xl font-semibold text-muted-foreground/20">0{s.n}</div>
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function MacroCalculator({ onSubscribe }) {
  const [form, setForm] = useState({ age: 30, sex: 'male', weight: 75, height: 175, activity: 'moderate', goal: 'maintain' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const calc = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/macro', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setResult(data)
    } catch (e) {
      toast.error('Could not calculate. Please check inputs.')
    } finally { setLoading(false) }
  }

  return (
    <section id="calculator" className="py-24 md:py-32 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-3"><TrendingUp className="h-3.5 w-3.5" /> AI Macro Calculator</div>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance mb-5">
              Know your macros. <span className="italic text-primary">We'll match them.</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">Tell us your goal and we'll instantly calculate your daily calories, protein, carbs, and fat — then recommend the perfect plan.</p>

            <div className="rounded-3xl bg-white shadow-xl border p-6 md:p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground">Sex</Label>
                  <Select value={form.sex} onValueChange={v => setForm(f => ({...f, sex: v}))}>
                    <SelectTrigger className="mt-1.5 h-11 rounded-xl"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs uppercase tracking-widest text-muted-foreground">Age</Label>
                  <Input type="number" value={form.age} onChange={e => setForm(f => ({...f, age: e.target.value}))} className="mt-1.5 h-11 rounded-xl" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground mb-2"><span>Weight</span><span className="font-semibold text-foreground">{form.weight} kg</span></div>
                <Slider value={[form.weight]} min={40} max={150} step={1} onValueChange={([v]) => setForm(f => ({...f, weight: v}))} />
              </div>
              <div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-muted-foreground mb-2"><span>Height</span><span className="font-semibold text-foreground">{form.height} cm</span></div>
                <Slider value={[form.height]} min={140} max={210} step={1} onValueChange={([v]) => setForm(f => ({...f, height: v}))} />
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
                    <button key={o.v} onClick={() => setForm(f => ({...f, goal: o.v}))} className={`h-11 rounded-xl border text-sm font-medium transition ${form.goal === o.v ? 'bg-foreground text-background border-foreground' : 'bg-white hover:border-foreground/40'}`}>{o.l}</button>
                  ))}
                </div>
              </div>
              <Button onClick={calc} disabled={loading} className="w-full h-12 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold shadow-lg shadow-primary/30">
                {loading ? 'Calculating…' : 'Calculate My Macros'} <Sparkles className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              {result ? (
                <motion.div key="res" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl bg-olive-deep text-white p-8 md:p-10 shadow-2xl">
                  <div className="text-xs uppercase tracking-widest mb-2" style={{color:'#dde8b9'}}>Your daily targets</div>
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="font-serif text-6xl md:text-7xl font-semibold">{result.calories}</span>
                    <span className="text-white/60">kcal / day</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-8">
                    {[
                      { l:'Protein', v: result.protein+'g', c:'linear-gradient(90deg,#dde8b9,#6f8a52)' },
                      { l:'Carbs', v: result.carbs+'g', c:'linear-gradient(90deg,#efe3c8,#b09f91)' },
                      { l:'Fat', v: result.fat+'g', c:'linear-gradient(90deg,#a9746e,#8a5a55)' },
                    ].map(m => (
                      <div key={m.l} className="rounded-2xl bg-white/5 p-4">
                        <div className="h-1 w-8 rounded-full mb-3" style={{background: m.c}} />
                        <div className="font-serif text-2xl font-semibold">{m.v}</div>
                        <div className="text-xs text-white/60 uppercase tracking-wider">{m.l}</div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-2xl p-6 text-white" style={{background:'linear-gradient(135deg,#6f8a52,#536c40,#3d5230)'}}>
                    <div className="text-xs uppercase tracking-widest opacity-80 mb-1">Recommended plan</div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-serif text-3xl font-semibold">{result.recommendedPlan} meals / week</div>
                        <div className="text-sm opacity-90">Perfectly matched to your goal</div>
                      </div>
                      <Button onClick={() => onSubscribe(null, { meals: result.recommendedPlan })} className="bg-white text-foreground hover:bg-white/90 rounded-full font-semibold">
                        Start Plan <ArrowRight className="ml-1 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="aspect-[4/5] rounded-3xl overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1543352632-5a4b24e4d2a6?w=1200&q=85&auto=format&fit=crop" alt="" className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{background:'linear-gradient(to top right, rgba(31,41,25,0.75), transparent)'}} />
                  <div className="absolute bottom-8 left-8 right-8 text-white">
                    <div className="font-serif text-3xl font-semibold mb-2">Precision nutrition.</div>
                    <div className="text-white/80">Fill in your details and we'll match a plan to your body and goal in seconds.</div>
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

function DeliveryMap() {
  return (
    <section id="delivery" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-3"><MapPin className="h-3.5 w-3.5" /> DFW Delivery</div>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance mb-5">
              Delivering fresh across <span className="italic text-primary">all of DFW</span>.
            </h2>
            <p className="text-muted-foreground text-lg mb-8">Free weekly delivery across 13 cities. Refrigerated vans. Contactless drop-off. Every Sunday & Wednesday.</p>
            <div className="flex flex-wrap gap-2">
              {DELIVERY_AREAS.map(a => (
                <div key={a} className="px-4 py-2 rounded-full bg-white border text-sm font-medium hover:border-primary hover:text-primary transition cursor-default">
                  <MapPin className="inline h-3.5 w-3.5 mr-1 text-primary" /> {a}
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent z-10 pointer-events-none" />
            <iframe
              title="DFW Coverage Map"
              src="https://www.google.com/maps?q=Dallas-Fort+Worth&output=embed"
              className="w-full h-full border-0 grayscale-[20%]"
              loading="lazy"
            />
            <div className="absolute top-4 left-4 glass rounded-2xl p-4 shadow-lg z-20">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse" />
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Live Coverage</div>
                  <div className="font-semibold text-sm">13 Cities · Free Delivery</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-[#0F172A] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(83,108,64,0.28),transparent_60%)]" />
      <div className="container relative">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest mb-3" style={{color:'#dde8b9'}}><Heart className="h-3.5 w-3.5" /> Loved Across DFW</div>
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance">
              Real results. <span className="italic" style={{color:'#dde8b9'}}>Real people.</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_,i) => <Star key={i} className="h-5 w-5" style={{color:'#efe3c8',fill:'#efe3c8'}} />)}
              </div>
              <div className="text-sm text-white/70">4.9 average · 1,200+ reviews</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i*0.1 }}>
              <div className="glass-dark rounded-3xl p-6 h-full flex flex-col">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_,i) => <Star key={i} className="h-4 w-4" style={{color:'#efe3c8',fill:'#efe3c8'}} />)}
                </div>
                <p className="text-white/90 leading-relaxed mb-6 flex-1">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm">{t.name}</div>
                    <div className="text-xs text-white/60">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA({ onCTA }) {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="relative rounded-[2rem] overflow-hidden p-10 md:p-20 text-white" style={{background:'linear-gradient(135deg,#6f8a52,#536c40 50%,#3d5230)'}}>
          <div className="absolute inset-0 opacity-30 mix-blend-overlay">
            <img src="https://images.pexels.com/photos/1591226/pexels-photo-1591226.jpeg?w=1800&q=85" alt="" className="w-full h-full object-cover" />
          </div>
          <div className="relative max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl font-semibold leading-tight tracking-tight text-balance mb-5">
              Right fuel,<br/><span className="italic">right on time.</span>
            </h2>
            <p className="text-white/90 text-lg mb-8">Join thousands of DFW residents eating better without lifting a spatula. Your first week ships in 3 days.</p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={onCTA} className="bg-white text-foreground hover:bg-white/90 rounded-full h-14 px-8 text-base font-semibold shadow-2xl">
                Start Your Subscription <ArrowRight className="ml-1 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })} className="bg-white/10 border-white/40 text-white hover:bg-white hover:text-foreground rounded-full h-14 px-8 text-base font-semibold">
                Browse Weekly Menu
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-[#0F172A] text-white/80 pt-20 pb-10">
      <div className="container">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <BrandMark className="h-10 w-10" />
              <div className="leading-none">
                <div className="font-serif text-xl font-semibold text-cream"><span className="italic">b</span>alanced <span className="italic">meal</span></div>
                <div className="text-[9px] uppercase tracking-[0.28em] text-cream/60 mt-1">Right Fuel For The Body</div>
              </div>
            </div>
            <p className="text-sm max-w-md leading-relaxed">Chef-crafted, macro-balanced meals delivered fresh across Dallas-Fort Worth. Real ingredients. Real cooking. Right on time. Made with love in Texas.</p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="h-9 w-9 rounded-full glass-dark flex items-center justify-center hover:bg-primary transition"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>
          <div>
            <div className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Menu</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#menu">Weekly Menu</a></li>
              <li><a href="#plans">Plans</a></li>
              <li><a href="#calculator">Macro Calculator</a></li>
              <li><a href="#delivery">Delivery Areas</a></li>
            </ul>
          </div>
          <div>
            <div className="font-semibold text-white mb-4 text-sm uppercase tracking-widest">Company</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Sustainability</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-white/50">
          <div>© {new Date().getFullYear()} Balanced Meal · DFW, Texas. All rights reserved.</div>
          <div className="flex gap-5"><a href="#">Privacy</a><a href="#">Terms</a><a href="#">FAQ</a></div>
        </div>
      </div>
    </footer>
  )
}

function SubscribeDialog({ open, onOpenChange, initialPlan, initialMeal }) {
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ email: '', name: '', zip: '', plan: initialPlan?.meals || 12, goal: 'maintain' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (open) {
      setStep(1); setSubmitted(false)
      setForm(f => ({ ...f, plan: initialPlan?.meals || 12 }))
    }
  }, [open, initialPlan])

  const submit = async () => {
    setSubmitting(true)
    try {
      const res = await fetch('/api/waitlist', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({...form, meals: initialMeal ? [initialMeal.id] : [] }) })
      if (!res.ok) throw new Error('failed')
      setSubmitted(true)
      toast.success('You are on the list! We\'ll be in touch shortly.')
    } catch (e) {
      toast.error('Something went wrong. Try again.')
    } finally { setSubmitting(false) }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[520px] p-0 overflow-hidden rounded-3xl">
        {!submitted ? (
          <>
            <div className="relative h-32" style={{background:'linear-gradient(135deg,#6f8a52,#536c40,#3d5230)'}}>
              <div className="absolute inset-0 opacity-30"><img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80" className="w-full h-full object-cover" alt=""/></div>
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
                        <button key={n} onClick={() => setForm(f => ({...f, plan: n}))} className={`h-14 rounded-xl border font-semibold transition ${form.plan===n ? 'bg-foreground text-background border-foreground' : 'bg-white hover:border-foreground/40'}`}>{n}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <Label className="text-xs uppercase tracking-widest text-muted-foreground">Your goal</Label>
                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {[{v:'loss',l:'Fat Loss'},{v:'maintain',l:'Maintain'},{v:'gain',l:'Muscle Gain'}].map(o => (
                        <button key={o.v} onClick={() => setForm(f => ({...f, goal: o.v}))} className={`h-11 rounded-xl border text-sm font-medium transition ${form.goal===o.v ? 'bg-foreground text-background border-foreground' : 'bg-white hover:border-foreground/40'}`}>{o.l}</button>
                      ))}
                    </div>
                  </div>
                </>
              )}
              {step === 2 && (
                <>
                  <div>
                    <Label>Full Name</Label>
                    <Input value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))} placeholder="Alex Johnson" className="mt-1.5 h-11 rounded-xl" />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input type="email" value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))} placeholder="you@email.com" className="mt-1.5 h-11 rounded-xl" />
                  </div>
                  <div>
                    <Label>DFW Zip Code</Label>
                    <Input value={form.zip} onChange={e => setForm(f => ({...f, zip: e.target.value}))} placeholder="75201" className="mt-1.5 h-11 rounded-xl" />
                  </div>
                </>
              )}
            </div>
            <DialogFooter className="px-6 pb-6 gap-2">
              {step === 2 && <Button variant="outline" onClick={() => setStep(1)} className="rounded-full">Back</Button>}
              {step === 1 ? (
                <Button onClick={() => setStep(2)} className="rounded-full bg-primary hover:bg-primary/90 text-white flex-1">Continue <ArrowRight className="ml-1 h-4 w-4" /></Button>
              ) : (
                <Button onClick={submit} disabled={submitting || !form.email || !form.zip} className="rounded-full bg-primary hover:bg-primary/90 text-white flex-1">
                  {submitting ? 'Reserving…' : 'Reserve My Plan'}
                </Button>
              )}
            </DialogFooter>
          </>
        ) : (
          <div className="p-10 text-center">
            <div className="h-16 w-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-semibold mb-2">You're in! 🎉</h3>
            <p className="text-muted-foreground mb-6">We just reserved your {form.plan}-meal plan. Our team will reach out within 24 hours to schedule your first DFW delivery.</p>
            <Button onClick={() => onOpenChange(false)} className="rounded-full bg-foreground text-background">Awesome, thanks!</Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

function App() {
  const [meals, setMeals] = useState([])
  const [plans, setPlans] = useState([])
  const [dialog, setDialog] = useState({ open: false, meal: null, plan: null })

  useEffect(() => {
    fetch('/api/meals').then(r => r.json()).then(d => setMeals(d.meals || []))
    fetch('/api/plans').then(r => r.json()).then(d => setPlans(d.plans || []))
  }, [])

  const openSubscribe = (meal = null, plan = null) => setDialog({ open: true, meal, plan })
  const closeSubscribe = () => setDialog(d => ({ ...d, open: false }))
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-center" richColors />
      <Nav onCTA={() => openSubscribe()} />
      <Hero onCTA={() => openSubscribe()} onMenu={() => scrollTo('menu')} />
      <TrustBar />
      <MenuSection meals={meals} onSubscribe={openSubscribe} />
      <PlansSection plans={plans} onSubscribe={openSubscribe} />
      <HowSection />
      <MacroCalculator onSubscribe={openSubscribe} />
      <DeliveryMap />
      <Testimonials />
      <FinalCTA onCTA={() => openSubscribe()} />
      <Footer />
      <SubscribeDialog open={dialog.open} onOpenChange={(o) => setDialog(d => ({...d, open: o}))} initialPlan={dialog.plan} initialMeal={dialog.meal} />
    </div>
  )
}

export default App
