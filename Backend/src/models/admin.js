import { db } from '../config/database.js'

export function findAdmin(email) {
  return db('admins').where({ email }).first('id', 'email', 'password_hash')
}

export function setSession(id, session) {
  return db('admins').where({ id }).update({ session_id: session })
}

export function findSession(id, session) {
  return db('admins').where({ id, session_id: session }).first('id', 'email')
}

export function endSession(id, session) {
  return db('admins').where({ id, session_id: session }).update({ session_id: null })
}
