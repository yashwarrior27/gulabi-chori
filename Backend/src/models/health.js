import { db } from '../config/database.js'

export async function checkDatabase() {
  await db.raw('SELECT 1')
}
