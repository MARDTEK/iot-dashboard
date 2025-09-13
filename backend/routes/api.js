const express = require('express');
const router = express.Router();
const SensorData = require('../models/SensorData');

// GET /api/data
// Obtener los últimos registros de sensores. 
// Se puede especificar un límite con el query param `limit`
router.get('/data', async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 50;
    const data = await SensorData.find()
      .sort({ timestamp: -1 })
      .limit(limit);
    res.json(data);
  } catch (err) {
    err.message = "❌ Error al obtener datos";
    next(err);
  }
});

module.exports = router;