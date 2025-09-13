require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const morgan = require('morgan');
const compression = require('compression');
const apiRoutes = require('./routes/api');
const SensorData = require('./models/SensorData');

// ============================
// CONFIGURACIÓN
// ============================
const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

// ============================
// MIDDLEWARE
// ============================
app.use(cors());
app.use(morgan('dev'));
app.use(compression());
app.use(bodyParser.json());

// ============================
// CONEXIÓN A MONGODB
// ============================
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error al conectar a MongoDB:", err));

// ============================
// RUTAS
// ============================

// Ruta raíz
app.get('/', (req, res) => {
  res.send("🚀 API IoT con Particle + MongoDB corriendo");
});

// Webhook de Particle
app.post('/webhook', async (req, res) => {
  try {
    console.log("📩 Webhook recibido:", req.body);

    // Formatear datos entrantes y guardar en Mongo
    const formateado = SensorData.formatData(req.body);
    const nuevoDato = new SensorData(formateado);
    await nuevoDato.save();

    res.status(200).send("OK");
  } catch (err) {
    console.error("❌ Error al guardar en Mongo:", err);
    res.status(500).send("Error al guardar en base de datos");
  }
});

// API REST
app.use('/api', apiRoutes);

// ============================
// MANEJO DE ERRORES
// ============================

// Manejo de rutas no definidas
app.use((req, res, next) => {
  const error = new Error('Ruta no encontrada 🚫');
  error.status = 404;
  next(error);
});

// Middleware de manejo de errores
app.use((error, req, res, next) => {
  res.status(error.status || 500);
  res.json({
    error: {
      message: error.message
    }
  });
});

// ============================
// INICIAR SERVIDOR
// ============================
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});