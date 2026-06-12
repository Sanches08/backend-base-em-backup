const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
const sequelize = require('../config/database');
const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');

async function run() {
  const clear = process.argv.includes('--clear');
  if (clear) await LeituraService.limparTudo();
  const rows = [];
  fs.createReadStream(path.resolve(__dirname, '../../data/em.csv'))
    .pipe(csv())
    .on('data', (d) => { try { rows.push(new LeituraRequestDTO(d)); } catch (e) {} })
    .on('end', async () => {
      await LeituraService.criarEmLote(rows);
      console.log(`Importados: ${rows.length}`);
      process.exit();
    });
}
run();
