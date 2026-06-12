const LeituraService = require('../services/LeituraService');
const sequelize = require('../config/database');
async function run() {
  await LeituraService.limparTudo();
  console.log("Banco Resetado.");
  process.exit();
}
run();
