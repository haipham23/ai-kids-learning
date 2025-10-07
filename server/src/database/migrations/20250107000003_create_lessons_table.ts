import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('lessons', (table) => {
    table.increments('id').primary();
    table.integer('topic_id').unsigned().notNullable();
    table.string('title', 100).notNullable();
    table.text('description').notNullable();
    table.text('content').notNullable();
    table.integer('order_index').notNullable().defaultTo(0);
    table.boolean('is_completed').notNullable().defaultTo(false);
    table.timestamp('created_at').defaultTo(knex.fn.now());
    
    table.foreign('topic_id').references('id').inTable('topics').onDelete('CASCADE');
    table.index('topic_id');
    table.index('order_index');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('lessons');
}

