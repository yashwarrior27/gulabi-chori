import { after, before, test } from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { randomBytes } from 'node:crypto'
process.env.JWT_SECRET = randomBytes(32).toString('hex')
const { default: app } = await import('../src/app.js')
import { db } from '../src/config/database.js'

let server
let url
before(async () => {
  server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  url = `http://127.0.0.1:${server.address().port}/api`
})
after(async () => {
  server.close()
  await db.destroy()
})

test('API works independently of MySQL', async () => {
  const response = await fetch(url + '/health')
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { status: 'ok' })
})

test('database readiness reflects query success', async t => {
  const query = t.mock.method(db, 'raw', async () => [])
  const response = await fetch(url + '/health/db')
  assert.equal(response.status, 200)
  assert.equal(query.mock.callCount(), 1)
})

test('database errors stay private', async t => {
  t.mock.method(db, 'raw', async () => { throw new Error('private') })
  const response = await fetch(url + '/health/db')
  assert.equal(response.status, 503)
  assert.deepEqual(await response.json(), { database: 'unavailable' })
})

test('unknown routes return JSON', async () => {
  const response = await fetch(url + '/unknown')
  assert.equal(response.status, 404)
  assert.deepEqual(await response.json(), { error: 'Route not found' })
})

test('protected endpoint rejects missing or invalid credentials', async () => {
  for (const cookie of ['', 'gc_admin=invalid']) {
    const response = await fetch(url + '/auth/me', { headers: { cookie } })
    assert.equal(response.status, 401)
  }
})

test('login rejects malformed credentials', async () => {
  const response = await fetch(url + '/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: [], password: 'invalid' }),
  })
  assert.equal(response.status, 400)
})

test('admin login and logout', async t => {
  const bcrypt = await import('bcryptjs')
  const email = 'test@example.com'
  const password = 'test-account-password'
  const hash = await bcrypt.hash(password, 4)
  let session
  const connection = {
    query({ sql }, params, done) {
      if (sql.includes('password_hash')) return done(null, [{ id: 1, email, password_hash: hash }])
      if (sql.startsWith('update')) {
        session = params[0]
        return done(null, { affectedRows: 1 })
      }
      done(null, session && session === params[1] ? [{ id: 1, email }] : [])
    },
  }
  t.mock.method(db.client, 'acquireConnection', async () => connection)
  t.mock.method(db.client, 'releaseConnection', async () => {})
  const login = value => fetch(url + '/auth/login', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password: value, remember: true }),
  })
  assert.equal((await login('wrong')).status, 401)
  const response = await login(password)
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { id: 1, email })
  const cookie = response.headers.get('set-cookie')
  assert.match(cookie, /HttpOnly/)
  assert.match(cookie, /Max-Age=604800/)
  const headers = { cookie: cookie.split(';')[0] }
  const me = () => fetch(url + '/auth/me', { headers })
  assert.equal((await me()).status, 200)
  assert.equal((await fetch(url + '/auth/logout', { method: 'POST', headers })).status, 204)
  assert.equal((await me()).status, 401)
})
