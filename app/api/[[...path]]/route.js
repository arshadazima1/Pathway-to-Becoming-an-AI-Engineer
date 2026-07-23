import { NextResponse } from 'next/server'
import { v4 as uuidv4 } from 'uuid'
import * as XLSX from 'xlsx'
import { getDb } from '@/lib/db'
import { isAdmin, setAdminSession, clearAdmin, setCustomerSession, getCustomer, clearCustomer } from '@/lib/auth'
import { generateFoodImage, buildFoodPrompt } from '@/lib/ai'

const PLANS = [
  { id: 6, meals: 6, weekly: 79, perMeal: 13.17, tag: 'Starter', desc: 'Perfect for trying us out \u2014 a few healthy meals to jumpstart the week.' },
  { id: 12, meals: 12, weekly: 149, perMeal: 12.42, tag: 'Popular', desc: 'Lunch + dinner covered for 6 days. Our most subscribed plan.' },
  { id: 18, meals: 18, weekly: 215, perMeal: 11.94, tag: 'Best Value', desc: '3 meals a day, 6 days. Full macro control for serious training.' },
  { id: 24, meals: 24, weekly: 279, perMeal: 11.63, tag: 'Family', desc: 'Feed a health-conscious family or an entire week of prep.' }
]

async function getPath(ctx) {
  const p = await ctx.params
  return (p?.path || []).join('/')
}

export async function GET(request, ctx) {
  const path = await getPath(ctx)
  try {
    if (path === '' || path === 'health') return NextResponse.json({ status: 'ok' })

    if (path === 'meals') {
      const db = await getDb()
      const meals = await db.collection('meals').find({}, { projection: { _id: 0 } }).sort({ order: 1 }).toArray()
      return NextResponse.json({ meals })
    }
    if (path === 'plans') return NextResponse.json({ plans: PLANS })

    if (path === 'admin/session') {
      return NextResponse.json({ authenticated: await isAdmin() })
    }
    if (path === 'admin/subscribers') {
      if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
      const db = await getDb()
      const items = await db.collection('waitlist').find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(200).toArray()
      return NextResponse.json({ items })
    }
    if (path === 'admin/stats') {
      if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
      const db = await getDb()
      const [mealsN, subs, customers] = await Promise.all([
        db.collection('meals').countDocuments(),
        db.collection('waitlist').countDocuments(),
        db.collection('customers').countDocuments()
      ])
      const revenue = subs * 149
      return NextResponse.json({ meals: mealsN, subscribers: subs, customers, mrr: revenue })
    }

    if (path === 'me') {
      const u = await getCustomer()
      if (!u) return NextResponse.json({ user: null })
      const db = await getDb()
      const orders = await db.collection('waitlist').find({ email: u.email }, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray()
      return NextResponse.json({ user: u, orders })
    }

    return NextResponse.json({ error: 'not found', path }, { status: 404 })
  } catch (e) {
    console.error('GET error', path, e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(request, ctx) {
  const path = await getPath(ctx)
  try {
    if (path === 'waitlist' || path === 'subscribe') {
      const body = await request.json().catch(() => ({}))
      const db = await getDb()
      const doc = {
        id: uuidv4(),
        email: (body.email || '').toLowerCase().trim(),
        name: body.name || '',
        zip: body.zip || '',
        plan: body.plan || null,
        meals: body.meals || [],
        goal: body.goal || null,
        status: 'active',
        createdAt: new Date().toISOString()
      }
      await db.collection('waitlist').insertOne(doc)
      // upsert customer
      if (doc.email) {
        await db.collection('customers').updateOne(
          { email: doc.email },
          { $set: { email: doc.email, name: doc.name, zip: doc.zip, plan: doc.plan, goal: doc.goal, status: 'active', updatedAt: new Date().toISOString() }, $setOnInsert: { createdAt: new Date().toISOString(), id: uuidv4() } },
          { upsert: true }
        )
      }
      return NextResponse.json({ ok: true, id: doc.id })
    }

    if (path === 'macro') {
      const body = await request.json().catch(() => ({}))
      const { age, sex, weight, height, activity, goal } = body
      const w = Number(weight), h = Number(height), a = Number(age)
      if (!w || !h || !a) return NextResponse.json({ error: 'missing fields' }, { status: 400 })
      const bmr = sex === 'female' ? (10*w + 6.25*h - 5*a - 161) : (10*w + 6.25*h - 5*a + 5)
      const actMap = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, athlete: 1.9 }
      const tdee = bmr * (actMap[activity] || 1.375)
      let cals = tdee
      if (goal === 'loss') cals = tdee - 500
      if (goal === 'gain') cals = tdee + 350
      const protein = Math.round(w * 2.0)
      const fat = Math.round((cals * 0.25) / 9)
      const carbs = Math.round((cals - protein*4 - fat*9) / 4)
      let mealsPerDay = 3
      if (goal === 'gain') mealsPerDay = 4
      const weeklyMeals = mealsPerDay * 6
      let recommendedPlan = 12
      if (weeklyMeals >= 22) recommendedPlan = 24
      else if (weeklyMeals >= 16) recommendedPlan = 18
      else if (weeklyMeals >= 10) recommendedPlan = 12
      else recommendedPlan = 6
      return NextResponse.json({ calories: Math.round(cals), protein, carbs, fat, recommendedPlan, weeklyMeals })
    }

    if (path === 'admin/login') {
      const body = await request.json().catch(() => ({}))
      if (body.password !== process.env.ADMIN_PASSWORD) return NextResponse.json({ error: 'invalid password' }, { status: 401 })
      await setAdminSession()
      return NextResponse.json({ ok: true })
    }
    if (path === 'admin/logout') {
      await clearAdmin()
      return NextResponse.json({ ok: true })
    }

    if (path === 'admin/upload-menu') {
      if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
      const form = await request.formData()
      const file = form.get('file')
      const generateImages = form.get('generateImages') === 'true'
      if (!file) return NextResponse.json({ error: 'no file' }, { status: 400 })
      const buf = Buffer.from(await file.arrayBuffer())
      const wb = XLSX.read(buf, { type: 'buffer' })
      const ws = wb.Sheets[wb.SheetNames[0]]
      const rows = XLSX.utils.sheet_to_json(ws, { defval: '' })
      if (!rows.length) return NextResponse.json({ error: 'empty sheet' }, { status: 400 })

      const meals = rows.map((r, i) => {
        const name = r['Meal Name'] || r['Name'] || r['name'] || `Meal ${i+1}`
        const category = r['Category'] || r['category'] || 'Chef Signature'
        const description = r['Description'] || r['description'] || `Chef-crafted ${name.toLowerCase()} with fresh, seasonal ingredients and balanced macros.`
        return {
          id: slugify(name) + '-' + Math.random().toString(36).slice(2,7),
          name,
          description,
          image: '',
          calories: Number(r['Calories'] || r['calories'] || 0),
          protein: Number(r['Protein'] || r['protein'] || 0),
          carbs: Number(r['Carbs'] || r['carbs'] || 0),
          fat: Number(r['Fat'] || r['fat'] || 0),
          price: Number(r['Price'] || r['price'] || 0),
          category,
          tags: [category].filter(Boolean),
          aiGenerated: false,
          order: i + 1,
          createdAt: new Date().toISOString()
        }
      })

      const db = await getDb()
      await db.collection('meals').deleteMany({})
      await db.collection('meals').insertMany(meals)

      // fire and forget image generation
      if (generateImages) {
        ;(async () => {
          for (const m of meals) {
            try {
              const prompt = buildFoodPrompt(m.name, m.description, m.category)
              const url = await generateFoodImage({ prompt, name: m.name })
              await db.collection('meals').updateOne({ id: m.id }, { $set: { image: url, aiGenerated: true } })
            } catch (e) {
              console.error('gen err', m.name, e.message)
            }
          }
        })()
      }

      return NextResponse.json({ ok: true, count: meals.length, generating: generateImages })
    }

    if (path === 'admin/generate-image') {
      if (!(await isAdmin())) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
      const body = await request.json().catch(() => ({}))
      const db = await getDb()
      const meal = await db.collection('meals').findOne({ id: body.id })
      if (!meal) return NextResponse.json({ error: 'not found' }, { status: 404 })
      const prompt = buildFoodPrompt(meal.name, meal.description, meal.category)
      const url = await generateFoodImage({ prompt, name: meal.name })
      await db.collection('meals').updateOne({ id: meal.id }, { $set: { image: url, aiGenerated: true } })
      return NextResponse.json({ ok: true, image: url })
    }

    if (path === 'auth/request') {
      const body = await request.json().catch(() => ({}))
      const email = (body.email || '').toLowerCase().trim()
      if (!email || !email.includes('@')) return NextResponse.json({ error: 'invalid email' }, { status: 400 })
      const code = String(Math.floor(100000 + Math.random() * 900000))
      const db = await getDb()
      await db.collection('auth_codes').insertOne({ email, code, createdAt: new Date().toISOString(), used: false })
      // MVP: return the code directly for demo (no email service)
      return NextResponse.json({ ok: true, demoCode: code })
    }
    if (path === 'auth/verify') {
      const body = await request.json().catch(() => ({}))
      const email = (body.email || '').toLowerCase().trim()
      const code = String(body.code || '').trim()
      const db = await getDb()
      const rec = await db.collection('auth_codes').find({ email, code, used: false }).sort({ createdAt: -1 }).limit(1).next()
      if (!rec) return NextResponse.json({ error: 'invalid code' }, { status: 401 })
      await db.collection('auth_codes').updateOne({ _id: rec._id }, { $set: { used: true } })
      await db.collection('customers').updateOne(
        { email },
        { $setOnInsert: { email, id: uuidv4(), createdAt: new Date().toISOString(), status: 'active' } },
        { upsert: true }
      )
      await setCustomerSession(email)
      return NextResponse.json({ ok: true })
    }
    if (path === 'auth/logout') {
      await clearCustomer()
      return NextResponse.json({ ok: true })
    }

    if (path === 'me/action') {
      const u = await getCustomer()
      if (!u) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
      const body = await request.json().catch(() => ({}))
      const db = await getDb()
      const action = body.action
      let update = { updatedAt: new Date().toISOString() }
      if (action === 'pause') update.status = 'paused'
      if (action === 'resume') update.status = 'active'
      if (action === 'skip') update.skipNextWeek = true
      if (action === 'unskip') update.skipNextWeek = false
      if (action === 'cancel') update.status = 'cancelled'
      if (action === 'upgrade' && body.plan) update.plan = Number(body.plan)
      await db.collection('customers').updateOne({ email: u.email }, { $set: update })
      return NextResponse.json({ ok: true })
    }

    return NextResponse.json({ error: 'not found', path }, { status: 404 })
  } catch (e) {
    console.error('POST error', path, e)
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'meal' }
