import { Model } from 'objection';

export default class Lesson extends Model {
  id!: number;
  topic_id!: number;
  title!: string;
  description!: string;
  content!: string;
  order_index!: number;
  is_completed!: boolean;
  created_at!: string;

  static get tableName() {
    return 'lessons';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['topic_id', 'title', 'description', 'content'],

      properties: {
        id: { type: 'integer' },
        topic_id: { type: 'integer' },
        title: { type: 'string', maxLength: 100 },
        description: { type: 'string' },
        content: { type: 'string' },
        order_index: { type: 'integer' },
        is_completed: { type: 'boolean' },
        created_at: { type: 'string' },
      },
    };
  }
}

