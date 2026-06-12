const app = require('./app');
const sequelize = require('./config/database');
const ensureDatabase = require('./config/ensureDatabase');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  await ensureDatabase();
  await sequelize.authenticate();
  await sequelize.sync();
  app.listen(PORT, () => console.log(`Servidor na porta ${PORT}`));
}
bootstrap();
