import knex from 'knex'
import config from '../../knexfile.mjs'

export const db = knex(config)
