const LeituraService = require('../services/LeituraService');
const LeituraRequestDTO = require('../dtos/LeituraRequestDTO');

class LeituraController {
  async getAll(req, res, next) {
    try { res.json(await LeituraService.listarLeituras(req.query)); } catch (e) { next(e); }
  }
  async getById(req, res, next) {
    try { res.json({ success: true, data: await LeituraService.buscarPorId(req.params.id) }); } catch (e) { next(e); }
  }
  async create(req, res, next) {
    try {
      const dto = new LeituraRequestDTO(req.body);
      const data = await LeituraService.criarLeitura(dto);
      res.status(201).json({ success: true, message: "Criado.", data });
    } catch (e) { next(e); }
  }
  async update(req, res, next) {
    try {
      const dto = new LeituraRequestDTO(req.body);
      const data = await LeituraService.atualizarLeitura(req.params.id, dto);
      res.json({ success: true, message: "Atualizado.", data });
    } catch (e) { next(e); }
  }
  async delete(req, res, next) {
    try { await LeituraService.removerLeitura(req.params.id); res.json({ success: true, message: "Removido." }); } catch (e) { next(e); }
  }
  async deleteAll(req, res, next) {
    try { await LeituraService.limparTudo(); res.json({ success: true, message: "Resetado." }); } catch (e) { next(e); }
  }
}
module.exports = new LeituraController();
