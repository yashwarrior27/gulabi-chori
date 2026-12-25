import bcrypt from 'bcryptjs'
import { db } from '../src/config/database.js'

const email = process.argv[2]?.trim().toLowerCase()
const password = process.env.ADMIN_PASSWORD

if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+$/.test(email) ||
    !password || password.length < 12 || bcrypt.truncates(password)) {
  console.error('Provide an email argument and ADMIN_PASSWORD (12+ characters, up to 72 bytes).')
  process.exit(1)
}

try {
  await db('admins').insert({ email, password_hash: await bcrypt.hash(password, 12) })
  console.log('Admin created.')
} catch (error) {
  if (error.code === 'ER_NO_SUCH_TABLE') console.error('Run npm run migrate first.')
  console.error('Could not create admin', error.code)
  process.exitCode = 1
} finally {
  await db.destroy()
}
