import 'reflect-metadata'
import { DataSource } from "typeorm";
import dotenv from 'dotenv';

dotenv.config()
const {
  POSTGRES_DB,
  POSTGRES_HOST,
  POSTGRES_PASSWORD,
  POSTGRES_PORT,
  POSTGRES_USER,
} = process.env

export const AppDataSource = new DataSource({
    type: 'postgres',
    port: parseInt(POSTGRES_PORT || '5432'),
    host: POSTGRES_HOST,
    username: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    database: POSTGRES_DB,
    synchronize: true,
    logging: false,
    entities: []
});