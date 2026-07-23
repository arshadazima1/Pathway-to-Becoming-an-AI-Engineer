import fs from 'fs'
import path from 'path'
import crypto from 'crypto'

const PROXY_URL = 'https://integrations.emergentagent.com/llm/images/generations'
const MODEL = 'gemini/gemini-2.5-flash-image'

const OUT_DIR = path.join(process.cwd(), 'public', 'generated')
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true })

export function buildFoodPrompt(name, description, category) {
  return `Ultra-realistic professional food photography of \"${name}\". ${description || ''}. ` +
    `Restaurant-quality plating on a matte ceramic plate or bowl, styled on a natural stone or oak wood surface. ` +
    `Shot with a Canon 5D DSLR, 50mm macro lens, natural window lighting, shallow depth of field with soft bokeh, ` +
    `vibrant natural colors, subtle steam or condensation, fresh herbs garnish. ` +
    `Overhead 45-degree angle. Instagram-worthy, luxury Michelin restaurant aesthetic. ` +
    `No text, no watermarks, no cutlery, no hands, no logos. High resolution square composition.`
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
