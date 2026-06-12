const axios = require('axios');
const url = "http://localhost:3000/api";
async function run() {
  try {
    const h = await axios.get(`${url}/health`);
    console.log("Health:", h.data);
    const l = await axios.get(`${url}/leituras?limit=1`);
    console.log("Leituras:", l.data.meta.total);
  } catch (e) { console.error("Erro no teste"); }
}
run();
