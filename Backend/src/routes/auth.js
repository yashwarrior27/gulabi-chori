import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { login, logout, me } from '../controllers/auth.js'
import { requireAdmin } from '../middleware/auth.js'

const router = Router()
router.use((req, res, next) => {
  res.set('Cache-Control', 'no-store')
  next()
})
router.post('/login', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  message: { error: 'Too many attempts. Try again later.' },
}), login)
router.get('/me', requireAdmin, me)
router.post('/logout', logout)

export default router
