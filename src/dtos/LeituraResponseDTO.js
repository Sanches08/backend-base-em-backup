class LeituraResponseDTO {
  static format(leitura) {
    return {
      id: leitura.id,
      station_id: leitura.station_id,
      timestamp: leitura.timestamp,
      temperature_c: leitura.temperature_c,
      humidity_pct: leitura.humidity_pct
    };
  }
  static formatMany(leituras) {
    return leituras.map(l => this.format(l));
  }
}
module.exports = LeituraResponseDTO;
