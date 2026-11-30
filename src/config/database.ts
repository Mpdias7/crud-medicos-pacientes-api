import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';
import path from 'path';

// Carrega o arquivo .env do diretório raiz do backend
dotenv.config({ path: path.join(__dirname, '../../config.env') });

const sequelize = new Sequelize(
  process.env.DB_NAME as string,
  process.env.DB_USER as string, 
  process.env.DB_PASSWORD as string,
  {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: 'postgres',
    logging: false,
  }
);

export { sequelize };