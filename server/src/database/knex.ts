import knex from 'knex';
import { Model } from 'objection';
import config from '../../knexfile';

const environment = process.env.NODE_ENV || 'development';
const knexConfig = config[environment];

const db = knex(knexConfig);

// Bind Objection.js models to the knex instance
Model.knex(db);

export default db;

