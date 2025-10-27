const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");

const TurnoSchema = new mongoose.Schema(
  {
    pacienteId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Paciente",
      required: true,
    },
    servicioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Servicio",
      required: true,
    },
    codigo: {
      type: String,
      required: true,
      unique: true,
    },
    estado: {
      type: String,
      enum: ["Pendiente", "En atención", "Atendido", "Cancelado"],
      default: "Pendiente",
    },
    turnoNumero: {
      type: Number,
    },
    fecha: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);


// Genera turnoNumero automáticamente (por servicio y día)
TurnoSchema.pre("save", async function (next) {
  if (this.isNew) {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const ultimo = await mongoose
      .model("Turno")
      .findOne({
        servicioId: this.servicioId,
        createdAt: { $gte: hoy },
      })
      .sort({ turnoNumero: -1 });

    this.turnoNumero = ultimo ? ultimo.turnoNumero + 1 : 1;
  }
  next();
});

// Índice compuesto: garantiza que turnoNumero sea único por servicio y por día
TurnoSchema.index(
  { servicioId: 1, turnoNumero: 1, fecha: 1 },
  { unique: true }
);

TurnoSchema.plugin(mongoosePaginate);

module.exports = mongoose.model("Turno", TurnoSchema);
