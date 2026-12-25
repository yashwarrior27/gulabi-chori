import app from './app.js'
import { db } from './config/database.js'

const port = Number(process.env.PORT || 5000)
const server = app.listen(port, () => {
  console.log(`Gulabi Chori API listening on port ${server.address().port}`)
})

function shutdown() {
  server.close(async () => {
    await db.destroy()
  })
}

process.once('SIGTERM', shutdown)
process.once('SIGINT', shutdown)
