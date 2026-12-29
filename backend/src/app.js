const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rescateRoutes = require('./routes/rescateRoutes');

const app = express();

app.use(helmet()); // cabeceras de seguridad
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:4200' }));
app.use(express.json({ limit: '10kb' }));

app.use('/rescates', rescateRoutes);

app.use((_req, res) => res.status(404).json({ mensaje: 'Ruta no encontrada' }));

// Manejo central de errores
app.use((err, _req, res, _next) => {
  if (err.name === 'ValidationError') {
    const errores = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ mensaje: 'Datos no válidos', errores });
  }
  if (err.name === 'CastError') return res.status(400).json({ mensaje: 'Identificador o dato no válido' });
  if (err.type === 'entity.parse.failed') return res.status(400).json({ mensaje: 'JSON mal formado' });
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
});

module.exports = app;
