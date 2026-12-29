const Rescate = require('../models/Rescate');

// Solo se aceptan estos campos; cualquier otro se ignora
const CAMPOS = ['titulo', 'descripcion', 'categoria', 'urgencia', 'estado', 'ubicacion'];
const filtrar = (body = {}) =>
  Object.fromEntries(CAMPOS.filter((c) => body[c] !== undefined).map((c) => [c, body[c]]));

const noEncontrado = (res) => res.status(404).json({ mensaje: 'Caso no encontrado' });

// GET /rescates
exports.listar = async (_req, res) => {
  const casos = await Rescate.find().sort({ createdAt: -1 });
  res.json(casos);
};

// GET /rescates/:id
exports.obtener = async (req, res) => {
  const caso = await Rescate.findById(req.params.id);
  if (!caso) return noEncontrado(res);
  res.json(caso);
};

// POST /rescates
exports.crear = async (req, res) => {
  const caso = await Rescate.create(filtrar(req.body));
  res.status(201).json(caso);
};

// PUT /rescates/:id  (actualiza solo los campos enviados)
exports.actualizar = async (req, res) => {
  const caso = await Rescate.findById(req.params.id);
  if (!caso) return noEncontrado(res);
  caso.set(filtrar(req.body));
  await caso.save(); // save() vuelve a validar el documento
  res.json(caso);
};

// DELETE /rescates/:id
exports.eliminar = async (req, res) => {
  const caso = await Rescate.findByIdAndDelete(req.params.id);
  if (!caso) return noEncontrado(res);
  res.json({ mensaje: 'Caso eliminado', id: req.params.id });
};
