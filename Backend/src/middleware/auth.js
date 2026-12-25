import { cookieName, verifySession } from '../config/auth.js'
import { findSession } from '../models/admin.js'

export async function requireAdmin(req, res, next) {
  const claims = verifySession(req.cookies[cookieName])
  const admin = claims?.sub && claims.jti && await findSession(claims.sub, claims.jti)
  if (!admin) return res.status(401).json({ error: 'Please sign in.' })
  req.admin = admin
  next()
}
