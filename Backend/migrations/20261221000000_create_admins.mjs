export async function up(knex) {
  if (await knex.schema.hasTable('admins')) {
    const columns = await knex('admins').columnInfo()
    for (const name of ['id', 'email', 'password_hash', 'session_id']) {
      if (!columns[name]) throw new Error(`Existing admins table lacks column ${name}`)
    }
    return
  }

  await knex.schema.createTable('admins', table => {
    table.increments('id')
    table.string('email', 254).notNullable().unique()
    table.specificType('password_hash', 'char(60)').notNullable()
    table.specificType('session_id', 'char(36)').nullable()
    table.charset('utf8mb4')
  })
}

export async function down() {
  // This table may predate Knex and contain existing accounts.
  throw new Error('The admins baseline cannot be rolled back automatically.')
}
