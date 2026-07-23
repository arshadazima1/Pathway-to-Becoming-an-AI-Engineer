import { cookies } from 'next/headers'
import crypto from 'crypto'
import { getDb } from './db'

export const ADMIN_COOKIE = 'bm_admin'
export const CUSTOMER_COOKIE = 'bm_customer'

function sign(value) {
  const secret = process.env.SESSION_SECRET || 'dev-secret'
  return crypto.createHmac('sha256', secret).update(value).digest('hex').slice(0, 32)
}

export async function setAdminSession() {
  const token = sign('admin:' + Date.now())
  const c = await cookies()
  c.set(ADMIN_COOKIE, token, { httpOnly: true, path: '/', maxAge: 60 * 60 * 8 })
  return token
}

export async function isAdmin() {
  const c = await cookies()
  const v = c.get(ADMIN_COOKIE)?.value
  return !!v
}

export async function clearAdmin() {
  const c = await cookies()
  c.delete(ADMIN_COOKIE)
}

export async function setCustomerSession(email) {
  const db = await getDb()
  const sessionId = crypto.randomBytes(24).toString('hex')
  await db.collection('sessions').insertOne({ sessionId, email, createdAt: new Date().toISOString() })
  const c = await cookies()
  c.set(CUSTOMER_COOKIE, sessionId, { httpOnly: true, path: '/', maxAge: 60 * 60 * 24 * 30 })
  return sessionId
}

export async function getCustomer() {
  const c = await cookies()
  const sid = c.get(CUSTOMER_COOKIE)?.value
  if (!sid) return null
  const db = await getDb()
  const s = await db.collection('sessions').findOne({ sessionId: sid })
  if (!s) return null
  const user = await db.collection('customers').findOne({ email: s.email })
  return user || { email: s.email }
}

export async function clearCustomer() {
  const c = await cookies()
  c.delete(CUSTOMER_COOKIE)
}
