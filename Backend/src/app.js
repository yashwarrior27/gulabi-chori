import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.js'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import healthRoutes from './routes/health.js'
import { handleError, notFound } from './middleware/errors.js'

const app = express()
const origins = process.env.CORS_ORIGINS ?? 'http://localhost:5173,http://localhost:5174'

app.use(helmet())
const allowed = origins.split(',').map(origin => origin.trim())
app.use(cors({ origin: allowed, credentials: true }))
app.use(cookieParser())
app.use((req, res, next) => {
  if (req.headers.origin && !allowed.includes(req.headers.origin)) {
    return res.status(403).json({ error: 'Origin denied' })
  }
  next()
})
app.use(express.json({ limit: '1mb' }))
app.use('/api/health', healthRoutes)
app.use('/api/auth', authRoutes)
app.use(notFound)
app.use(handleError)

export default app
