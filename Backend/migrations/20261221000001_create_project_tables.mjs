function addStatusAndTimestamps(table, knex) {
  table.boolean('status').notNullable().defaultTo(true)
  table.timestamp('created_at').notNullable().defaultTo(knex.fn.now())
  table.timestamp('updated_at').notNullable()
    .defaultTo(knex.raw('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'))
  table.charset('utf8mb4')
}

export async function up(knex) {
  await knex.schema.createTable('users', table => {
    table.increments('id')
    table.string('name').notNullable()
    table.string('email', 254).notNullable().unique()
    table.string('password').notNullable().comment('Password hash')
    table.string('role', 50).notNullable().defaultTo('user')
    table.string('session_token').nullable()
    addStatusAndTimestamps(table, knex)
  })

  await knex.schema.createTable('categories', table => {
    table.increments('id')
    table.string('name').notNullable()
    table.text('description').nullable()
    addStatusAndTimestamps(table, knex)
  })

  await knex.schema.createTable('products', table => {
    table.increments('id')
    table.string('name').notNullable()
    table.integer('category_id').unsigned().notNullable()
      .references('id').inTable('categories').onDelete('RESTRICT')
    table.string('product_code', 100).notNullable().unique()
    table.text('description').nullable()
    table.decimal('price', 12, 2).notNullable()
    table.json('json').nullable()
    addStatusAndTimestamps(table, knex)
  })

  await knex.schema.createTable('galleries', table => {
    table.increments('id')
    table.string('image', 2048).notNullable()
    addStatusAndTimestamps(table, knex)
  })

  await knex.schema.createTable('testimonials', table => {
    table.increments('id')
    table.string('image', 2048).nullable()
    table.string('name').notNullable()
    table.text('description').notNullable()
    addStatusAndTimestamps(table, knex)
  })

  await knex.schema.createTable('admin_audit_logs', table => {
    table.bigIncrements('id')
    table.integer('admin_id').notNullable().index()
    table.string('action', 100).notNullable().index()
    table.string('subject_type', 50).notNullable()
    table.bigInteger('subject_id').unsigned().nullable()
    table.json('before_values').nullable()
    table.json('after_values').nullable()
    table.text('reason').nullable()
    table.timestamp('created_at').notNullable().defaultTo(knex.fn.now()).index()
    table.charset('utf8mb4')
    table.collate('utf8mb4_general_ci')
  })
}

export async function down(knex) {
  for (const name of ['admin_audit_logs', 'testimonials', 'galleries', 'products', 'categories', 'users']) {
    await knex.schema.dropTable(name)
  }
}
