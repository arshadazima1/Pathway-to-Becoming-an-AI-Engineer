import { NextResponse } from 'next/server'
import { MongoClient } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'balanced_meal'

let cachedClient = null
async function getDb() {
  if (!cachedClient) {
    cachedClient = new MongoClient(uri)
    await cachedClient.connect()
  }
  return cachedClient.db(dbName)
}

const MEALS = [
  {
    id: 'chicken-shawarma-oats-wrap',
    name: 'Chicken Shawarma Spinach Oats Wrap',
    description: 'Marinated grilled chicken, spinach oats wrap, tahini yogurt, pickled onions & crisp greens.',
    image: 'https://images.unsplash.com/photo-1668665771757-4d42737d295a?w=1200&q=80&auto=format&fit=crop',
    calories: 480, protein: 42, carbs: 38, fat: 14, price: 13.99,
    category: 'High Protein', tags: ['High Protein', 'Chef Signature']
  },
  {
    id: 'black-rice-cottage-cheese',
    name: 'Black Rice Veg Pilaf + Cottage Cheese',
    description: 'Antioxidant-rich forbidden black rice, roasted seasonal veg, herbed cottage cheese.',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80&auto=format&fit=crop',
    calories: 520, protein: 34, carbs: 62, fat: 12, price: 12.99,
    category: 'Vegetarian', tags: ['Vegetarian', 'Diabetic Friendly']
  },
  {
    id: 'chickpea-pasta-tilapia',
    name: 'Chickpea Pasta + Lemon Pepper Tilapia',
    description: 'High-protein chickpea fusilli, pan-seared tilapia, lemon-pepper butter, roasted asparagus.',
    image: 'https://images.unsplash.com/photo-1712334562767-5d366d0c40d9?w=1200&q=80&auto=format&fit=crop',
    calories: 540, protein: 46, carbs: 44, fat: 16, price: 15.99,
    category: 'Seafood', tags: ['High Protein', 'Gluten Free']
  },
  {
    id: 'chickpea-pasta-shrimp',
    name: 'Chickpea Pasta + Lemon Pepper Shrimp',
    description: 'Gulf shrimp, chickpea pasta, roasted cherry tomatoes, garlic-herb olive oil.',
    image: 'https://images.unsplash.com/photo-1604259597308-5321e8e4789c?w=1200&q=80&auto=format&fit=crop',
    calories: 510, protein: 44, carbs: 42, fat: 15, price: 15.99,
    category: 'Seafood', tags: ['High Protein', 'Gluten Free']
  },
  {
    id: 'seekh-kebab-quinoa',
    name: 'Seekh Kebab + Saffron Quinoa',
    description: 'Chargrilled seekh kebabs, fluffy saffron quinoa, mint-yogurt sauce, cucumber salad.',
    image: 'https://images.unsplash.com/photo-1602881916963-5daf2d97c06e?w=1200&q=80&auto=format&fit=crop',
    calories: 560, protein: 48, carbs: 46, fat: 18, price: 14.99,
    category: 'High Protein', tags: ['High Protein', 'Muscle Gain']
  },
  {
    id: 'cauliflower-fried-rice-chicken',
    name: 'Cauliflower Fried Rice + Chicken Chilli',
    description: 'Wok-tossed cauliflower fried rice, tender chicken chilli, sesame, scallions.',
    image: 'https://images.unsplash.com/photo-1604497198754-a2183225cdc4?w=1200&q=80&auto=format&fit=crop',
    calories: 460, protein: 40, carbs: 28, fat: 14, price: 13.99,
    category: 'Low Carb', tags: ['Low Carb', 'Weight Loss']
  },
  {
    id: 'mongolian-beef-ramen',
    name: 'Mongolian Beef Pot + Ramen',
    description: 'Slow-braised Mongolian beef, whole wheat ramen, bok choy, five-spice broth.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=80&auto=format&fit=crop',
    calories: 580, protein: 42, carbs: 58, fat: 18, price: 16.99,
    category: 'Chef Signature', tags: ['Chef Signature', 'Muscle Gain']
  }
]

const PLANS = [
  { id: 6, meals: 6, weekly: 79, perMeal: 13.17, tag: 'Starter', desc: 'Perfect for trying us out — a few healthy meals to jumpstart the week.' },
  { id: 12, meals: 12, weekly: 149, perMeal: 12.42, tag: 'Popular', desc: 'Lunch + dinner covered for 6 days. Our most subscribed plan.' },
  { id: 18, meals: 18, weekly: 215, perMeal: 11.94, tag: 'Best Value', desc: '3 meals a day, 6 days. Full macro control for serious training.' },
  { id: 24, meals: 24, weekly: 279, perMeal: 11.63, tag: 'Family', desc: 'Feed a health-conscious family or an entire week of prep.' }
]

export async function GET(request, { params }) {
  const path = (params?.path || []).join('/')
  try {
    if (path === '' || path === 'health') {
      return NextResponse.json({ status: 'ok', service: 'balanced-meal' })
    }
    if (path === 'meals') {
      return NextResponse.json({ meals: MEALS })
    }
    if (path === 'plans') {
      return NextResponse.json({ plans: PLANS })
    }
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}

export async function POST(request, { params }) {
  const path = (params?.path || []).join('/')
  try {
    const body = await request.json().catch(() => ({}))
    if (path === 'waitlist' || path === 'subscribe') {
      const db = await getDb()
      const doc = {
        id: uuidv4(),
        email: body.email || '',
        name: body.name || '',
        zip: body.zip || '',
        plan: body.plan || null,
        meals: body.meals || [],
        goal: body.goal || null,
        createdAt: new Date().toISOString()
      }
      await db.collection('waitlist').insertOne(doc)
      return NextResponse.json({ ok: true, id: doc.id })
    }
    if (path === 'macro') {
      const { age, sex, weight, height, activity, goal } = body
      const w = Number(weight), h = Number(height), a = Number(age)
      if (!w || !h || !a) return NextResponse.json({ error: 'missing fields' }, { status: 400 })
      // Mifflin-St Jeor
      const bmr = sex === 'female' ? (10*w + 6.25*h - 5*a - 161) : (10*w + 6.25*h - 5*a + 5)
      const actMap = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, athlete: 1.9 }
      const tdee = bmr * (actMap[activity] || 1.375)
      let cals = tdee
      if (goal === 'loss') cals = tdee - 500
      if (goal === 'gain') cals = tdee + 350
      // Macro split: high protein
      const protein = Math.round(w * 2.0)
      const fat = Math.round((cals * 0.25) / 9)
      const carbs = Math.round((cals - protein*4 - fat*9) / 4)
      // Meals recommendation
      let mealsPerDay = 3
      if (goal === 'gain') mealsPerDay = 4
      const weeklyMeals = mealsPerDay * 6
      let recommendedPlan = 12
      if (weeklyMeals >= 22) recommendedPlan = 24
      else if (weeklyMeals >= 16) recommendedPlan = 18
      else if (weeklyMeals >= 10) recommendedPlan = 12
      else recommendedPlan = 6
      return NextResponse.json({
        calories: Math.round(cals),
        protein, carbs, fat,
        recommendedPlan,
        weeklyMeals
      })
    }
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500 })
  }
}
