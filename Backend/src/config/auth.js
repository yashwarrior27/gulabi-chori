import jwt from 'jsonwebtoken'

const secret = process.env.JWT_SECRET
if (!secret || Buffer.byteLength(secret) < 32) {
  throw new Error('Set JWT_SECRET to at least 32 random bytes before starting the API.')
}

export const cookieName = 'gc_admin'
export const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
  path: '/api',
}
const claims = { issuer: 'gulabi-chori-api', audience: 'gulabi-chori-dashboard' }

export function signSession(id, session, expiresIn) {
  return jwt.sign({}, secret, {
    ...claims, algorithm: 'HS256', subject: String(id), jwtid: session, expiresIn,
  })
}

export function verifySession(token) {
  try {
    return jwt.verify(token, secret, { ...claims, algorithms: ['HS256'] })
  } catch {
    return null
  }
}
