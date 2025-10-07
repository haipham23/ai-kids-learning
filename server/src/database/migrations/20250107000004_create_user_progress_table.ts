import type { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  return knex.schema.createTable('user_progress', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable();
    table.integer('lesson_id').unsigned().notNullable();
    table.timestamp('completed_at').defaultTo(knex.fn.now());
    
    table.foreign('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.foreign('lesson_id').references('id').inTable('lessons').onDelete('CASCADE');
    
    table.unique(['user_id', 'lesson_id']);
    table.index('user_id');
    table.index('lesson_id');
  });
}

export async function down(knex: Knex): Promise<void> {
  return knex.schema.dropTableIfExists('user_progress');
}

