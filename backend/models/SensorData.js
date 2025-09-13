const mongoose = require('mongoose');

const SensorDataSchema = new mongoose.Schema({
  temp: Number,
  humidity: Number,
  pressure: Number,
  air_quality: String,
  dust_lpo: Number,
  dust_ratio: Number,
  dust_concentration: Number,
  timestamp: { type: Date, default: Date.now }
});

// Método para formatear datos entrantes desde Particle
SensorDataSchema.statics.formatData = function (raw) {
  return {
    temp: raw.temp,
    humidity: raw.humidity,
    pressure: raw.pressure,
    air_quality: raw["air-quality"],
    dust_lpo: raw["dust-lpo"],
    dust_ratio: raw["dust-ratio"],
    dust_concentration: raw["dust-concentration"]
  };
};

module.exports = mongoose.model('SensorData', SensorDataSchema);
