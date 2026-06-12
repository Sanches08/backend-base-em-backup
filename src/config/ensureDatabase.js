const { Client } = require('pg');
require('dotenv').config();

async function ensureDatabase() {
  const config = {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_MAINTENANCE_NAME
  };

  const client = new Client(config);
  try {
    await client.connect();
    const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${process.env.DB_NAME}'`);
    if (res.rowCount === 0) {
      console.log(`Banco de dados ${process.env.DB_NAME} nÃ£o encontrado. Criando...`);
      await client.query(`CREATE DATABASE ${process.env.DB_NAME}`);
      console.log(`Banco de dados ${process.env.DB_NAME} criado com sucesso.`);
    }
  } catch (error) {
    console.error('Erro ao verificar/criar banco de dados:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}
module.exports = ensureDatabase;
