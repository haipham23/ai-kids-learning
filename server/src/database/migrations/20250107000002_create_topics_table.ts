import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('topics', (table) => {
    table.increments('id').primary();
    table.string('title', 100).notNullable();
    table.text('description').notNullable();
    table.string('icon', 50).notNullable();
    table.string('color', 50).notNullable();
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('topics');
}

