// Point d'entrée unique de la couche données.
import { createJsonStore } from './jsonStore.js';
import { createPostgresStore } from './postgresStore.js';
import { config } from '../config.js';

if (!['json', 'postgres'].includes(config.dbType)) {
  throw new Error(`DB_TYPE invalide : ${config.dbType}. Valeurs acceptées : json, postgres.`);
}

export const store = config.dbType === 'postgres'
  ? createPostgresStore()
  : createJsonStore();
