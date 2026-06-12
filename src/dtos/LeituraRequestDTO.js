const parseNumber = require('../utils/parseNumber');
const ApiError = require('../utils/ApiError');

class LeituraRequestDTO {
  constructor(data) {
    this.station_id = data.station_id;
    this.timestamp = data.timestamp;
    this.temperature_c = parseNumber(data.temperature_c);
    this.humidity_pct = parseNumber(data.humidity_pct);
    this.validate();
  }

  validate() {
    if (!this.station_id) throw new ApiError(400, "station_id Ã© obrigatÃ³rio.");
    if (!this.timestamp || isNaN(Date.parse(this.timestamp))) throw new ApiError(400, "timestamp invÃ¡lido.");
    if (isNaN(this.temperature_c)) throw new ApiError(400, "temperature_c deve ser um nÃºmero.");
    if (isNaN(this.humidity_pct) || this.humidity_pct < 0 || this.humidity_pct > 100) {
      throw new ApiError(400, "humidity_pct deve estar entre 0 e 100.");
    }
  }
}
module.exports = LeituraRequestDTO;
