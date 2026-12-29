const { Schema, model } = require('mongoose');

// Crea un campo obligatorio que solo admite los valores de la lista
const opciones = (campo, valores, porDefecto) => ({
  type: String,
  required: [true, `El campo ${campo} es obligatorio`],
  enum: { values: valores, message: `${campo} debe ser: ${valores.join(', ')}` },
  ...(porDefecto && { default: porDefecto })
});

const texto = (campo, max) => ({
  type: String,
  required: [true, `El campo ${campo} es obligatorio`],
  trim: true,
  maxlength: [max, `${campo} admite máximo ${max} caracteres`]
});

const rescateSchema = new Schema(
  {
    titulo: texto('titulo', 80),
    descripcion: texto('descripcion', 500),
    categoria: opciones('categoria', ['Perro', 'Gato', 'Silvestre']),
    urgencia: opciones('urgencia', ['Alta', 'Media', 'Baja']),
    estado: opciones('estado', ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'], 'Rescatado'),
    ubicacion: { type: String, trim: true, maxlength: 120 }
  },
  {
    collection: 'rescates',
    timestamps: true,
    // La API devuelve "id" en lugar de "_id"
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => { delete ret._id; return ret; }
    }
  }
);

module.exports = model('Rescate', rescateSchema);
