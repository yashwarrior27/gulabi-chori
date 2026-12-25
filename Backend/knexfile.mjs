import { existsSync } from 'node:fs'
import { join } from 'node:path'

const envFile = join(import.meta.dirname, '.env')
if (existsSync(envFile)) process.loadEnvFile(envFile)

export default {
  client: 'mysql2',
  connection: {
    host: process.env.DB_HOST || '127.0.0.1',
    port: Number(process.env.DB_PORT || 3306),
    socketPath: process.env.DB_SOCKET || undefined,
    database: process.env.DB_NAME || 'gulabi_chori',
    user: process.env.DB_USER || 'gulabi_app',
    password: process.env.DB_PASSWORD,
    connectTimeout: 5000,
    charset: 'utf8mb4',
  },
  pool: { min: 0, max: 10 },
  acquireConnectionTimeout: 6000,
  compileSqlOnError: false,
  migrations: {
    directory: join(import.meta.dirname, 'migrations'),
    extension: 'mjs',
    loadExtensions: ['.mjs'],
  },
}
