'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, Upload, LogOut, Sparkles, Users, DollarSign, Utensils,
  ImageIcon, Loader2, CheckCircle2, RefreshCw, Download, ArrowLeft
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { toast, Toaster } from 'sonner'
import { BrandMark } from '@/components/brand'

function LoginScreen({ onLogin }) {
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('/api/admin/login', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ password }) })
      if (!res.ok) throw new Error('Invalid password')
      onLogin()
    } catch (e) {
      toast.error(e.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{background:'linear-gradient(135deg,#1f2919,#2a3b1e 50%,#3d5230)'}}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex h-16 w-16 rounded-2xl items-center justify-center mb-4 shadow-2xl" style={{background:'#faf7ec'}}>
            <BrandMark className="h-10 w-10" />
          </div>
          <h1 className="font-serif text-3xl font-semibold text-white mb-1"><span className="italic">b</span>alanced <span className="italic">meal</span></h1>
          <p className="text-white/60 text-[10px] uppercase tracking-[0.28em]">Admin Console · DFW Operations</p>
        </div>
        <form onSubmit={submit} className="glass-dark rounded-3xl p-8 space-y-4">
          <div>
            <Label className="text-white/80">Admin Password</Label>
            <Input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter password" autoFocus className="mt-2 h-12 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/50 focus-visible:ring-white/40" />
          </div>
          <Button type="submit" disabled={loading || !password} className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 font-semibold">
            {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
            Sign in
          </Button>
          <a href="/" className="block text-center text-xs text-white/50 hover:text-white transition"><ArrowLeft className="inline h-3 w-3 mr-1" /> Back to site</a>
        </form>
      </motion.div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value, sub }) {
  return (
    <Card className="rounded-2xl border-0 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center"><Icon className="h-5 w-5" /></div>
          <Badge variant="secondary" className="text-xs">Live</Badge>
        </div>
        <div className="font-serif text-3xl font-semibold">{value}</div>
        <div className="text-sm text-muted-foreground mt-1">{label}</div>
        {sub && <div className="text-xs text-primary mt-2 font-medium">{sub}</div>}
      </CardContent>
    </Card>
  )
}

function MenuManager({ meals, refresh }) {
  const [busy, setBusy] = useState({})
  const regen = async (id) => {
    setBusy(b => ({...b, [id]: true}))
    try {
      const res = await fetch('/api/admin/generate-image', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ id }) })
      const d = await res.json()
      if (!res.ok) throw new Error(d.error)
      toast.success('New AI image generated')
      await refresh()
    } catch (e) { toast.error(e.message) }
    finally { setBusy(b => ({...b, [id]: false})) }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-serif text-2xl font-semibold">Current Menu <span className="text-muted-foreground text-lg">({meals.length} meals)</span></h3>
        <Button variant="outline" onClick={refresh} className="rounded-full"><RefreshCw className="h-4 w-4 mr-2" /> Refresh</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {meals.map(m => (
          <div key={m.id} className="rounded-2xl border bg-white overflow-hidden hover:shadow-lg transition">
            <div className="relative aspect-video bg-muted">
              {m.image ? <img src={m.image} alt={m.name} className="w-full h-full object-cover" /> : (
                <div className="flex items-center justify-center h-full text-muted-foreground"><ImageIcon className="h-8 w-8" /></div>
              )}
              {m.aiGenerated && <div className="absolute top-2 left-2 glass rounded-full px-2 py-0.5 text-[10px] font-semibold text-primary flex items-center gap-1"><Sparkles className="h-3 w-3" /> AI</div>}
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="font-semibold text-sm leading-tight">{m.name}</div>
                <div className="text-sm font-semibold">${Number(m.price).toFixed(2)}</div>
              </div>
              <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{m.description}</div>
              <div className="flex gap-3 mt-3 text-[10px] uppercase tracking-wider text-muted-foreground">
                <span>{m.calories}c</span><span>{m.protein}p</span><span>{m.carbs}cb</span><span>{m.fat}f</span>
              </div>
              <Button size="sm" variant="outline" disabled={busy[m.id]} onClick={() => regen(m.id)} className="w-full mt-3 h-8 rounded-full text-xs">
                {busy[m.id] ? <><Loader2 className="h-3 w-3 animate-spin mr-1" /> Generating…</> : <><Sparkles className="h-3 w-3 mr-1" /> Generate AI Image</>}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function UploadPanel({ onDone }) {
  const [file, setFile] = useState(null)
  const [genImages, setGenImages] = useState(true)
  const [uploading, setUploading] = useState(false)

  const downloadSample = () => {
    const csv = 'Meal Name,Description,Calories,Protein,Carbs,Fat,Price,Category\nGrilled Salmon Bowl,Wild-caught salmon with quinoa and roasted veg,520,44,42,18,15.99,Seafood\nTurkey Meatballs Zoodles,Herb turkey meatballs on zucchini noodles with marinara,410,38,22,16,12.99,Low Carb\nTeriyaki Chicken Rice,Glazed chicken breast with jasmine rice and broccoli,540,46,58,10,13.99,High Protein'
    const blob = new Blob([csv], {type:'text/csv'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = 'balanced-meal-template.csv'; a.click()
  }

  const upload = async () => {
    if (!file) return
    setUploading(true)
    try {
      const fd = new FormData()
      fd.append('file', file)
      fd.append('generateImages', String(genImages))
      const res = await fetch('/api/admin/upload-menu', { method: 'POST', body: fd })
      const d = await res.json()
      if (!res.ok) throw new Error(d.error || 'failed')
      toast.success(`Menu replaced with ${d.count} meals. ${d.generating ? 'AI images generating in background…' : ''}`)
      setFile(null)
      onDone()
    } catch (e) { toast.error(e.message) }
    finally { setUploading(false) }
  }

  return (
    <div className="rounded-3xl border-2 border-dashed border-primary/30 bg-primary/5 p-8 md:p-10">
      <div className="flex flex-col md:flex-row items-start gap-6">
        <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center shrink-0">
          <Upload className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-serif text-2xl font-semibold mb-1">Upload Weekly Menu</h3>
          <p className="text-sm text-muted-foreground mb-5">Upload an Excel (.xlsx) or CSV with columns: Meal Name, Description, Calories, Protein, Carbs, Fat, Price, Category. This replaces the current week's menu.</p>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <label className="flex-1 cursor-pointer">
              <div className="rounded-xl border bg-white h-12 px-4 flex items-center gap-3 hover:border-primary transition">
                <Upload className="h-4 w-4 text-primary" />
                <span className="text-sm text-muted-foreground truncate">{file?.name || 'Choose Excel or CSV file…'}</span>
              </div>
              <input type="file" accept=".xlsx,.xls,.csv" onChange={e => setFile(e.target.files?.[0])} className="hidden" />
            </label>
            <Button variant="outline" onClick={downloadSample} className="rounded-xl h-12"><Download className="h-4 w-4 mr-2" /> Sample</Button>
          </div>

          <div className="flex items-center justify-between gap-4 p-4 bg-white rounded-xl border mb-5">
            <div>
              <div className="font-semibold text-sm flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> Auto-generate AI food photography</div>
              <div className="text-xs text-muted-foreground mt-0.5">Nano Banana (gemini-2.5-flash-image) creates a restaurant-quality image for every meal</div>
            </div>
            <Switch checked={genImages} onCheckedChange={setGenImages} />
          </div>

          <Button onClick={upload} disabled={!file || uploading} className="h-12 rounded-full bg-primary hover:bg-primary/90 px-8 font-semibold shadow-lg shadow-primary/30">
            {uploading ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Uploading…</> : <><Upload className="h-4 w-4 mr-2" /> Replace Weekly Menu</>}
          </Button>
        </div>
      </div>
    </div>
  )
}

function Subscribers({ items }) {
  return (
    <div className="rounded-2xl border bg-white overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-muted/50"><tr className="text-left"><th className="px-4 py-3 font-semibold">Email</th><th className="px-4 py-3 font-semibold">Name</th><th className="px-4 py-3 font-semibold">Zip</th><th className="px-4 py-3 font-semibold">Plan</th><th className="px-4 py-3 font-semibold">Goal</th><th className="px-4 py-3 font-semibold">Signed up</th></tr></thead>
        <tbody>
          {items.length === 0 && <tr><td colSpan="6" className="text-center py-8 text-muted-foreground">No subscribers yet</td></tr>}
          {items.map(i => (
            <tr key={i.id} className="border-t hover:bg-muted/20">
              <td className="px-4 py-3 font-medium">{i.email || '—'}</td>
              <td className="px-4 py-3">{i.name || '—'}</td>
              <td className="px-4 py-3">{i.zip || '—'}</td>
              <td className="px-4 py-3">{i.plan ? `${i.plan} meals` : '—'}</td>
              <td className="px-4 py-3">{i.goal || '—'}</td>
              <td className="px-4 py-3 text-muted-foreground text-xs">{new Date(i.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Dashboard({ onLogout }) {
  const [stats, setStats] = useState({ meals: 0, subscribers: 0, customers: 0, mrr: 0 })
  const [meals, setMeals] = useState([])
  const [subs, setSubs] = useState([])

  const load = async () => {
    const [s, m, sub] = await Promise.all([
      fetch('/api/admin/stats').then(r => r.json()),
      fetch('/api/meals').then(r => r.json()),
      fetch('/api/admin/subscribers').then(r => r.json())
    ])
    setStats(s); setMeals(m.meals || []); setSubs(sub.items || [])
  }
  useEffect(() => { load() }, [])

  const logout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    onLogout()
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-white sticky top-0 z-40">
        <div className="container flex items-center justify-between h-16">
          <a href="/admin" className="flex items-center gap-2.5">
            <BrandMark className="h-9 w-9" />
            <div>
              <div className="font-serif text-lg font-semibold"><span className="italic">b</span>alanced <span className="italic">meal</span> · Admin</div>
              <div className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Right Fuel For The Body</div>
            </div>
          </a>
          <div className="flex items-center gap-2">
            <a href="/" target="_blank" className="text-sm text-muted-foreground hover:text-foreground">View site ↗</a>
            <Button variant="outline" onClick={logout} size="sm" className="rounded-full"><LogOut className="h-4 w-4 mr-2" /> Logout</Button>
          </div>
        </div>
      </header>

      <main className="container py-8 space-y-8">
        <div>
          <h1 className="font-serif text-4xl font-semibold mb-1">Dashboard</h1>
          <p className="text-muted-foreground">Manage your weekly menu, subscribers, and AI-generated food photography.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard icon={Utensils} label="Meals on menu" value={stats.meals} sub="This week" />
          <StatCard icon={Users} label="Total subscribers" value={stats.subscribers} sub="All time" />
          <StatCard icon={CheckCircle2} label="Active customers" value={stats.customers} />
          <StatCard icon={DollarSign} label="Est. MRR" value={`$${stats.mrr.toLocaleString()}`} sub="Based on avg plan" />
        </div>

        <Tabs defaultValue="menu" className="space-y-6">
          <TabsList className="bg-white border rounded-full h-11 p-1">
            <TabsTrigger value="menu" className="rounded-full px-5">Menu</TabsTrigger>
            <TabsTrigger value="upload" className="rounded-full px-5">Upload Excel</TabsTrigger>
            <TabsTrigger value="subs" className="rounded-full px-5">Subscribers</TabsTrigger>
          </TabsList>
          <TabsContent value="menu"><MenuManager meals={meals} refresh={load} /></TabsContent>
          <TabsContent value="upload"><UploadPanel onDone={load} /></TabsContent>
          <TabsContent value="subs"><Subscribers items={subs} /></TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

function AdminApp() {
  const [authed, setAuthed] = useState(null)
  useEffect(() => {
    fetch('/api/admin/session').then(r => r.json()).then(d => setAuthed(!!d.authenticated))
  }, [])
  if (authed === null) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
  return (
    <>
      <Toaster position="top-center" richColors />
      {authed ? <Dashboard onLogout={() => setAuthed(false)} /> : <LoginScreen onLogin={() => setAuthed(true)} />}
    </>
  )
}

export default AdminApp
