import { Model } from 'objection';

export default class Topic extends Model {
  id!: number;
  title!: string;
  description!: string;
  icon!: string;
  color!: string;
  created_at!: string;

  static get tableName() {
    return 'topics';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['title', 'description', 'icon', 'color'],

      properties: {
        id: { type: 'integer' },
        title: { type: 'string', maxLength: 100 },
        description: { type: 'string' },
        icon: { type: 'string', maxLength: 50 },
        color: { type: 'string', maxLength: 50 },
        created_at: { type: 'string' },
      },
    };
  }
}

