import { randomUUID } from 'node:crypto'
import bcrypt from 'bcryptjs'
import { cookieName, cookieOptions, signSession, verifySession } from '../config/auth.js'
import { endSession, findAdmin, setSession } from '../models/admin.js'

const dummyHash = bcrypt.hashSync(randomUUID(), 12)

export async function login(req, res) {
  const { email, password, remember } = req.body ?? {}
  if (typeof email !== 'string' || !email.trim() || email.length > 254 ||
      typeof password !== 'string' || !password || bcrypt.truncates(password)) {
    return res.status(400).json({ error: 'Enter a valid email and password.' })
  }

  const admin = await findAdmin(email.trim().toLowerCase())
  const valid = await bcrypt.compare(password, admin?.password_hash ?? dummyHash)
  if (!admin || !valid) {
    return res.status(401).json({ error: 'Invalid email or password.' })
  }

  const session = randomUUID()
  const seconds = remember === true ? 7 * 86400 : 3600
  const token = signSession(admin.id, session, seconds)
  await setSession(admin.id, session)
  const options = remember === true ? { ...cookieOptions, maxAge: seconds * 1000 } : cookieOptions
  res.cookie(cookieName, token, options).json({ id: admin.id, email: admin.email })
}

export async function logout(req, res) {
  const claims = verifySession(req.cookies[cookieName])
  if (claims?.sub && claims.jti) await endSession(claims.sub, claims.jti)
  res.clearCookie(cookieName, cookieOptions).sendStatus(204)
}

export function me(req, res) {
  res.json(req.admin)
}
