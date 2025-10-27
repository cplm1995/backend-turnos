const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");

const ServicioSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      enum: [
        "Medicina general",
        "Odontología",
        "Laboratorio",
        "Vacunación",
        "Otro",
      ],
    },
    codigo: {
      type: String,
      trim: true,
      required: true,
      unique: true, // evita duplicados
    },
  },
  { timestamps: true }
);

// Agregar plugin
ServicioSchema.plugin(mongoosePaginate);

module.exports = mongoose.model("Servicio", ServicioSchema);
