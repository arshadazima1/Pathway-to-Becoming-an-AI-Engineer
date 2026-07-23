import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

const PROXY_URL = 'https://integrations.emergentagent.com/llm/images/generations'
const MODEL = 'gemini/gemini-2.5-flash-image'

const OUT_DIR = path.join(process.cwd(), 'public', 'generated')
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true })

export function buildFoodPrompt(name, description, category) {
  return `Photorealistic food photography of "${name}". ${description || ''}. ` +
    `Warm, inviting home-cooked plating on a natural stoneware plate or bowl. ` +
    `Background: soft natural oak wood, linen, or cream-colored surface with organic props (fresh herbs, wooden spoon, cloth napkin). ` +
    `Earthy tones matching a Balanced Meal aesthetic: sage green, cream, warm terracotta, olive. ` +
    `Shot with a Canon 5D DSLR, 50mm lens at f/2.8, soft window daylight, gentle shadows, shallow depth of field with subtle bokeh. ` +
    `Overhead 45-degree angle. Real, clean, appetizing — feels like a meal a caring parent just made, not a luxury restaurant. ` +
    `Fresh, vibrant, wholesome. No text, no watermarks, no cutlery, no hands, no logos. High resolution square composition.`
}

export async function generateFoodImage({ prompt, name = 'meal' }) {
  const key = process.env.EMERGENT_LLM_KEY
  if (!key) throw new Error('EMERGENT_LLM_KEY not set')

  const res = await fetch(PROXY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${key}` },
    body: JSON.stringify({ model: MODEL, prompt, n: 1 })
  })
  if (!res.ok) {
    const t = await res.text()
    throw new Error(`Image gen failed: ${res.status} ${t.slice(0, 200)}`)
  }
  const data = await res.json()
  const b64 = data?.data?.[0]?.b64_json
  if (!b64) throw new Error('No image bytes in response')

  const buf = Buffer.from(b64, 'base64')
  const filename = `${slugify(name)}-${crypto.randomBytes(4).toString('hex')}.png`
  const filePath = path.join(OUT_DIR, filename)
  fs.writeFileSync(filePath, buf)
  return `/generated/${filename}`
}

function slugify(s) {
  return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'meal'
}
