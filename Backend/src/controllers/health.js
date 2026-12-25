import { checkDatabase } from '../models/health.js'

export function health(req, res) {
  res.json({ status: 'ok' })
}

export async function readiness(req, res) {
  try {
    await checkDatabase()
  } catch (error) {
    console.error('MySQL check failed', error.code)
    return res.status(503).json({ database: 'unavailable' })
  }
  res.json({ database: 'connected' })
}
