import { Router } from 'express'
import { health, readiness } from '../controllers/health.js'

const router = Router()
router.get('/', health)
router.get('/db', readiness)

export default router
