import { MongoClient } from 'mongodb'

const uri = process.env.MONGO_URL
const dbName = process.env.DB_NAME || 'balanced_meal'

let cached = global._mongo
if (!cached) cached = global._mongo = { client: null, db: null, seeded: false }

export async function getDb() {
  if (!cached.db) {
    cached.client = new MongoClient(uri)
    await cached.client.connect()
    cached.db = cached.client.db(dbName)
  }
  if (!cached.seeded) {
    await seedMeals(cached.db)
    cached.seeded = true
  }
  return cached.db
}

const DEFAULT_MEALS = [
  { id: 'chicken-shawarma-oats-wrap', name: 'Chicken Shawarma Spinach Oats Wrap', description: 'Marinated grilled chicken, spinach oats wrap, tahini yogurt, pickled onions & crisp greens.', image: 'https://images.unsplash.com/photo-1668665771757-4d42737d295a?w=1200&q=80&auto=format&fit=crop', calories: 480, protein: 42, carbs: 38, fat: 14, price: 13.99, category: 'High Protein', tags: ['High Protein','Chef Signature'], aiGenerated: false, order: 1 },
  { id: 'black-rice-cottage-cheese', name: 'Black Rice Veg Pilaf + Cottage Cheese', description: 'Antioxidant-rich forbidden black rice, roasted seasonal veg, herbed cottage cheese.', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80&auto=format&fit=crop', calories: 520, protein: 34, carbs: 62, fat: 12, price: 12.99, category: 'Vegetarian', tags: ['Vegetarian','Diabetic Friendly'], aiGenerated: false, order: 2 },
  { id: 'chickpea-pasta-tilapia', name: 'Chickpea Pasta + Lemon Pepper Tilapia', description: 'High-protein chickpea fusilli, pan-seared tilapia, lemon-pepper butter, roasted asparagus.', image: 'https://images.unsplash.com/photo-1712334562767-5d366d0c40d9?w=1200&q=80&auto=format&fit=crop', calories: 540, protein: 46, carbs: 44, fat: 16, price: 15.99, category: 'Seafood', tags: ['High Protein','Gluten Free'], aiGenerated: false, order: 3 },
  { id: 'chickpea-pasta-shrimp', name: 'Chickpea Pasta + Lemon Pepper Shrimp', description: 'Gulf shrimp, chickpea pasta, roasted cherry tomatoes, garlic-herb olive oil.', image: 'https://images.unsplash.com/photo-1604259597308-5321e8e4789c?w=1200&q=80&auto=format&fit=crop', calories: 510, protein: 44, carbs: 42, fat: 15, price: 15.99, category: 'Seafood', tags: ['High Protein','Gluten Free'], aiGenerated: false, order: 4 },
  { id: 'seekh-kebab-quinoa', name: 'Seekh Kebab + Saffron Quinoa', description: 'Chargrilled seekh kebabs, fluffy saffron quinoa, mint-yogurt sauce, cucumber salad.', image: 'https://images.unsplash.com/photo-1602881916963-5daf2d97c06e?w=1200&q=80&auto=format&fit=crop', calories: 560, protein: 48, carbs: 46, fat: 18, price: 14.99, category: 'High Protein', tags: ['High Protein','Muscle Gain'], aiGenerated: false, order: 5 },
  { id: 'cauliflower-fried-rice-chicken', name: 'Cauliflower Fried Rice + Chicken Chilli', description: 'Wok-tossed cauliflower fried rice, tender chicken chilli, sesame, scallions.', image: 'https://images.unsplash.com/photo-1604497198754-a2183225cdc4?w=1200&q=80&auto=format&fit=crop', calories: 460, protein: 40, carbs: 28, fat: 14, price: 13.99, category: 'Low Carb', tags: ['Low Carb','Weight Loss'], aiGenerated: false, order: 6 },
  { id: 'mongolian-beef-ramen', name: 'Mongolian Beef Pot + Ramen', description: 'Slow-braised Mongolian beef, whole wheat ramen, bok choy, five-spice broth.', image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=80&auto=format&fit=crop', calories: 580, protein: 42, carbs: 58, fat: 18, price: 16.99, category: 'Chef Signature', tags: ['Chef Signature','Muscle Gain'], aiGenerated: false, order: 7 }
]

async function seedMeals(db) {
  const count = await db.collection('meals').countDocuments()
  if (count === 0) {
    await db.collection('meals').insertMany(DEFAULT_MEALS.map(m => ({ ...m, createdAt: new Date().toISOString() })))
  }
}
