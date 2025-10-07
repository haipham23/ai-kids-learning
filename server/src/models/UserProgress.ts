import { Model } from 'objection';

export default class UserProgress extends Model {
  id!: number;
  user_id!: number;
  lesson_id!: number;
  completed_at!: string;

  static get tableName() {
    return 'user_progress';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['user_id', 'lesson_id'],

      properties: {
        id: { type: 'integer' },
        user_id: { type: 'integer' },
        lesson_id: { type: 'integer' },
        completed_at: { type: 'string' },
      },
    };
  }
}

