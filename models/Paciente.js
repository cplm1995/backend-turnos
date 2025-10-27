const mongoose = require("mongoose");

const PacienteSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    documento: {
      type: String,
      required: true,
      unique: true,
    },
    telefono: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Paciente", PacienteSchema);
