export function notFound(req, res) {
  res.status(404).json({ error: 'Route not found' })
}

export function handleError(error, req, res, next) {
  if (res.headersSent) return next(error)
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ error: 'Invalid request' })
  }
  console.error(error)
  res.status(500).json({ error: 'Internal server error' })
}
