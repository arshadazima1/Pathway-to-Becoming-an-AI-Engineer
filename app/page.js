import Landing from '@/components/landing/landing'
import { getDb } from '@/lib/db'

const PLANS = [
  { id: 6,  meals: 6,  weekly: 79,  perMeal: 13.17, tag: 'Starter',    desc: 'Perfect for trying us out \u2014 a few healthy meals to jumpstart the week.' },
  { id: 12, meals: 12, weekly: 149, perMeal: 12.42, tag: 'Popular',    desc: 'Lunch + dinner covered for 6 days. Our most subscribed plan.' },
  { id: 18, meals: 18, weekly: 215, perMeal: 11.94, tag: 'Best Value', desc: '3 meals a day, 6 days. Full macro control for serious training.' },
  { id: 24, meals: 24, weekly: 279, perMeal: 11.63, tag: 'Family',     desc: 'Feed a health-conscious family or an entire week of prep.' }
]

export const revalidate = 60

export default async function HomePage() {
  let meals = []
  try {
    const db = await getDb()
    meals = await db.collection('meals').find({}, { projection: { _id: 0 } }).sort({ order: 1 }).toArray()
  } catch (e) { /* fall through with empty */ }
  return <Landing meals={meals} plans={PLANS} />
}
