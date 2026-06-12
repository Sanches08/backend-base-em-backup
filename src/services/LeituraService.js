const LeituraRepository = require('../repositories/LeituraRepository');
const LeituraResponseDTO = require('../dtos/LeituraResponseDTO');
const ApiError = require('../utils/ApiError');

class LeituraService {
  async listarLeituras(filters) {
    const page = parseInt(filters.page) || 1;
    const limit = parseInt(filters.limit) || 20;
    const { count, rows } = await LeituraRepository.findAll({ ...filters, page, limit });
    return {
      data: LeituraResponseDTO.formatMany(rows),
      meta: { total: count, page, limit, totalPages: Math.ceil(count / limit) }
    };
  }

  async buscarPorId(id) {
    const leitura = await LeituraRepository.findById(id);
    if (!leitura) throw new ApiError(404, "Leitura nÃ£o encontrada.");
    return LeituraResponseDTO.format(leitura);
  }

  async criarLeitura(dto) {
    const nova = await LeituraRepository.create(dto);
    return LeituraResponseDTO.format(nova);
  }

  async criarEmLote(dtos) { return await LeituraRepository.bulkCreate(dtos); }

  async atualizarLeitura(id, dto) {
    const atualizada = await LeituraRepository.update(id, dto);
    if (!atualizada) throw new ApiError(404, "Leitura nÃ£o encontrada.");
    return LeituraResponseDTO.format(atualizada);
  }

  async removerLeitura(id) {
    const ok = await LeituraRepository.delete(id);
    if (!ok) throw new ApiError(404, "Leitura nÃ£o encontrada.");
  }

  async limparTudo() { await LeituraRepository.deleteAll(); }
}
module.exports = new LeituraService();
