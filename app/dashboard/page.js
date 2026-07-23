'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Leaf, Mail, ShieldCheck, Loader2, LogOut, Pause, Play,
  SkipForward, TrendingUp, Package, ArrowRight, ArrowLeft, MapPin, Calendar, X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { toast, Toaster } from 'sonner'
import { BrandMark } from '@/components/brand'

function SignIn({ onDone }) {
  const [step, setStep] = useState(1)
  const [email, setEmail] = useState('')
  const [code, setCode] = useState('')
  const [demoCode, setDemoCode] = useState('')
  const [loading, setLoading] = useState(false)

  const request = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/request', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email }) })
      const d = await res.json()
      if (!res.ok) throw new Error(d.error)
      setDemoCode(d.demoCode || '')
      setStep(2)
      toast.success('Code sent!')
    } catch (e) { toast.error(e.message) } finally { setLoading(false) }
  }
  const verify = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/auth/verify', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ email, code }) })
      const d = await res.json()
      if (!res.ok) throw new Error(d.error)
      onDone()
    } catch (e) { toast.error(e.message) } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{background:'linear-gradient(135deg,#faf7ec,#efe3c8 50%,#dde8b9)'}}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-16 w-16 rounded-2xl bg-white items-center justify-center mb-4 shadow-xl"><BrandMark className="h-10 w-10" /></div>
          <h1 className="font-serif text-3xl font-semibold text-olive-deep">Welcome back</h1>
          <p className="text-muted-foreground text-sm">Sign in to manage your subscription</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8 border">
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form key="s1" onSubmit={request} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="space-y-4">
                <div>
                  <Label>Email address</Label>
                  <div className="relative mt-2">
                    <Mail className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <Input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="you@email.com" className="pl-10 h-12 rounded-xl" />
                  </div>
                </div>
                <Button type="submit" disabled={loading || !email} className="w-full h-12 rounded-full bg-primary hover:bg-primary/90">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Send login code <ArrowRight className="ml-1 h-4 w-4" />
                </Button>
              </motion.form>
            ) : (
              <motion.form key="s2" onSubmit={verify} initial={{opacity:0,x:20}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-20}} className="space-y-4">
                <div className="text-sm text-muted-foreground">We sent a 6-digit code to <span className="font-semibold text-foreground">{email}</span></div>
                {demoCode && (
                  <div className="rounded-xl bg-accent/10 border border-accent/30 p-3 text-xs">
                    <div className="font-semibold text-accent-foreground mb-1">🚀 MVP Demo mode</div>
                    Since email delivery isn't hooked up yet, your code is: <span className="font-mono font-bold text-base tracking-widest">{demoCode}</span>
                  </div>
                )}
                <div>
                  <Label>Login code</Label>
                  <Input value={code} onChange={e => setCode(e.target.value.replace(/\D/g,'').slice(0,6))} required maxLength={6} placeholder="123456" className="mt-2 h-12 rounded-xl text-center font-mono text-2xl tracking-[0.5em]" />
                </div>
                <Button type="submit" disabled={loading || code.length !== 6} className="w-full h-12 rounded-full bg-primary hover:bg-primary/90">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <ShieldCheck className="h-4 w-4 mr-2" />}
                  Verify & sign in
                </Button>
                <button type="button" onClick={() => setStep(1)} className="text-xs text-muted-foreground hover:text-foreground w-full text-center"><ArrowLeft className="inline h-3 w-3 mr-1" /> Change email</button>
              </motion.form>
            )}
          </AnimatePresence>
          <a href="/" className="block text-center text-xs text-muted-foreground hover:text-foreground mt-6">← Back to Balanced Meal</a>
        </div>
      </motion.div>
    </div>
  )
}

function CustomerDashboard({ user, orders, refresh, onLogout }) {
  const activeOrder = orders.find(o => o.status !== 'cancelled') || orders[0]
  const plan = user.plan || activeOrder?.plan || 12
  const status = user.status || 'active'
  const skip = user.skipNextWeek

  const action = async (a, payload = {}) => {
    const res = await fetch('/api/me/action', { method: 'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ action: a, ...payload }) })
    if (res.ok) { toast.success('Updated'); refresh() } else toast.error('Failed')
  }

  const nextDelivery = () => {
    const d = new Date()
    const dow = d.getDay()
    const daysTillSun = (7 - dow) % 7 || 7
    d.setDate(d.getDate() + daysTillSun)
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <a href="/dashboard" className="flex items-center gap-2.5">
            <BrandMark className="h-9 w-9" />
            <div className="leading-none">
              <div className="font-serif text-lg font-semibold text-olive-deep"><span className="italic">b</span>alanced <span className="italic">meal</span></div>
              <div className="text-[9px] uppercase tracking-[0.28em] text-olive/70 mt-0.5">Right Fuel For The Body</div>
            </div>
          </a>
          <div className="flex items-center gap-3">
            <a href="/" className="text-sm text-muted-foreground hover:text-foreground hidden sm:inline">Home</a>
            <Button variant="outline" onClick={onLogout} size="sm" className="rounded-full"><LogOut className="h-4 w-4 mr-2" /> Sign out</Button>
          </div>
        </div>
      </header>

      <main className="container py-10 space-y-8">
        <div>
          <h1 className="font-serif text-4xl md:text-5xl font-semibold">Welcome back{user.name ? `, ${user.name.split(' ')[0]}` : ''} 👋</h1>
          <p className="text-muted-foreground mt-1">{user.email}</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 border-0 rounded-3xl overflow-hidden text-white" style={{background:'linear-gradient(135deg,#6f8a52,#536c40 55%,#3d5230)'}}>
            <CardContent className="p-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-80 mb-1">Your Plan</div>
                  <div className="font-serif text-5xl font-semibold">{plan} meals / week</div>
                </div>
                <Badge className={`${status==='active'?'bg-white text-primary':'bg-white/20 text-white'}`}>{status.toUpperCase()}</Badge>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-80 mb-1">Next Delivery</div>
                  <div className="font-semibold flex items-center gap-2"><Calendar className="h-4 w-4" /> {skip ? 'Skipped' : nextDelivery()}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest opacity-80 mb-1">Delivery Zone</div>
                  <div className="font-semibold flex items-center gap-2"><MapPin className="h-4 w-4" /> {user.zip || activeOrder?.zip || 'DFW'}</div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mt-8">
                {status !== 'paused' ? (
                  <Button onClick={() => action('pause')} variant="secondary" className="rounded-full bg-white/15 hover:bg-white/25 text-white border-0"><Pause className="h-4 w-4 mr-2" /> Pause Subscription</Button>
                ) : (
                  <Button onClick={() => action('resume')} className="rounded-full bg-white text-primary hover:bg-white/90"><Play className="h-4 w-4 mr-2" /> Resume</Button>
                )}
                {!skip ? (
                  <Button onClick={() => action('skip')} variant="secondary" className="rounded-full bg-white/15 hover:bg-white/25 text-white border-0"><SkipForward className="h-4 w-4 mr-2" /> Skip next week</Button>
                ) : (
                  <Button onClick={() => action('unskip')} variant="secondary" className="rounded-full bg-white/15 hover:bg-white/25 text-white border-0"><SkipForward className="h-4 w-4 mr-2" /> Un-skip</Button>
                )}
                <Button onClick={() => action('cancel')} variant="secondary" className="rounded-full bg-white/10 hover:bg-red-500 hover:text-white text-white/90 border-0"><X className="h-4 w-4 mr-2" /> Cancel</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-0 shadow-sm">
            <CardContent className="p-6">
              <div className="text-xs uppercase tracking-widest text-muted-foreground mb-3">Upgrade Plan</div>
              <p className="text-sm text-muted-foreground mb-4">More meals = less per meal.</p>
              <div className="space-y-2">
                {[6,12,18,24].map(p => (
                  <button key={p} disabled={p===plan} onClick={() => action('upgrade', { plan: p })} className={`w-full flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition ${p===plan ? 'bg-primary/10 border-primary text-primary font-semibold' : 'hover:border-primary hover:text-primary'}`}>
                    <span>{p} meals / week</span>
                    {p===plan ? <Badge>Current</Badge> : <TrendingUp className="h-4 w-4" />}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold mb-4 flex items-center gap-2"><Package className="h-5 w-5" /> Recent Orders</h2>
          <Card className="rounded-2xl border-0 shadow-sm overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-muted/40"><tr className="text-left"><th className="px-4 py-3 font-semibold">Date</th><th className="px-4 py-3 font-semibold">Plan</th><th className="px-4 py-3 font-semibold">Goal</th><th className="px-4 py-3 font-semibold">Status</th></tr></thead>
              <tbody>
                {orders.length === 0 && <tr><td colSpan="4" className="text-center py-8 text-muted-foreground">No orders yet — <a href="/#plans" className="text-primary underline">start a plan</a></td></tr>}
                {orders.map(o => (
                  <tr key={o.id} className="border-t">
                    <td className="px-4 py-3 text-muted-foreground text-xs">{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td className="px-4 py-3 font-medium">{o.plan ? `${o.plan} meals` : '—'}</td>
                    <td className="px-4 py-3 capitalize">{o.goal || '—'}</td>
                    <td className="px-4 py-3"><Badge variant={o.status==='active'?'default':'secondary'} className={o.status==='active' ? 'bg-primary' : ''}>{o.status || 'active'}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </main>
    </div>
  )
}

function DashApp() {
  const [state, setState] = useState({ loading: true, user: null, orders: [] })

  const load = async () => {
    const res = await fetch('/api/me')
    const d = await res.json()
    setState({ loading: false, user: d.user, orders: d.orders || [] })
  }
  useEffect(() => { load() }, [])

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setState({ loading: false, user: null, orders: [] })
  }

  if (state.loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
  return (
    <>
      <Toaster position="top-center" richColors />
      {state.user ? <CustomerDashboard user={state.user} orders={state.orders} refresh={load} onLogout={logout} /> : <SignIn onDone={load} />}
    </>
  )
}

export default DashApp
