const express = require('express');
const router = express.Router();
const leituraRoutes = require('./leituraRoutes');

router.get('/', (req, res) => res.json({ message: "API EM Rodando", endpoints: ["/api/health", "/api/leituras"] }));
router.get('/health', (req, res) => res.json({ status: "ok" }));
router.use('/leituras', leituraRoutes);

module.exports = router;
