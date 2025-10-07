import { Model } from 'objection';

export default class User extends Model {
  id!: number;
  username!: string;
  email!: string;
  password_hash!: string;
  created_at!: string;
  updated_at!: string;

  static get tableName() {
    return 'users';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['username', 'email', 'password_hash'],

      properties: {
        id: { type: 'integer' },
        username: { type: 'string', minLength: 3, maxLength: 50 },
        email: { type: 'string', format: 'email', maxLength: 100 },
        password_hash: { type: 'string', maxLength: 255 },
        created_at: { type: 'string' },
        updated_at: { type: 'string' },
      },
    };
  }
}

