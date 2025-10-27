const Turno = require("../models/Turno");
const Servicio = require("../models/Servicio");
const Paciente = require("../models/Paciente");
const PDFDocument = require("pdfkit");

// Crear turno automáticamente (crea paciente si no existe)
exports.crearTurno = async (req, res) => {
  try {
    const { documento, servicioId, tipoAtencion } = req.body;

    // Buscar paciente
    const paciente = await Paciente.findOne({ documento });
    if (!paciente)
      return res.status(404).json({ msg: "Paciente no encontrado" });

    // Buscar servicio
    const servicio = await Servicio.findById(servicioId);
    if (!servicio)
      return res.status(404).json({ msg: "Servicio no encontrado" });

    // Generar código del turno
    const prefix = servicio.codigo; // Ej: MG, OD, etc.
    const cantidad = await Turno.countDocuments({ servicioId });
    const codigo = `${prefix}${(cantidad + 1).toString().padStart(1, "0")}`;

    // Crear turno
    const nuevoTurno = new Turno({
      pacienteId: paciente._id,
      servicioId: servicio._id,
      codigo,
      tipoAtencion,
      estado: "Pendiente",
    });

    await nuevoTurno.save();

    // Populate para enviar los nombres directamente
    const turnoPopulado = await Turno.findById(nuevoTurno._id)
      .populate("pacienteId", "nombre documento")
      .populate("servicioId", "nombre codigo");

    res.status(201).json({ turno: turnoPopulado });
  } catch (error) {
    console.error("Error al crear turno:", error);
    res.status(500).json({ msg: "Error al crear turno" });
  }
};

// Obtener turnos del día agrupados por servicio
exports.obtenerTurnosDelDia = async (req, res) => {
  try {
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);

    const turnos = await Turno.find({
      createdAt: { $gte: hoy },
      estado: { $in: ["pendiente", "en atencion", "atendido", "cancelado"] },
    })
      .populate("servicioId", "nombre codigo")
      .populate("pacienteId", "nombre documento")
      .sort({ createdAt: 1 });

    const agrupados = turnos.reduce((acc, turno) => {
      const nombreServicio = turno.servicioId
        ? turno.servicioId.nombre
        : "Sin servicio";

      if (!acc[nombreServicio]) acc[nombreServicio] = [];
      acc[nombreServicio].push(turno);

      return acc;
    }, {});

    res.json(agrupados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Error al obtener los turnos del día" });
  }
};

// Generar ticket PDF
exports.generarTicket = async (req, res) => {
  try {
    const { id } = req.params;
    const turno = await Turno.findById(id)
      .populate("pacienteId", "nombre documento")
      .populate("servicioId", "nombre codigo");

    if (!turno) {
      return res.status(404).json({ msg: "Turno no encontrado" });
    }

    const doc = new PDFDocument();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=turno_${turno.codigo}.pdf`
    );

    doc.fontSize(18).text("Ticket de Turno", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Paciente: ${turno.pacienteId.nombre}`);
    doc.text(`Servicio: ${turno.servicioId.nombre}`);
    doc.text(`Código: ${turno.codigo}`);
    doc.text(`Estado: ${turno.estado}`);
    doc.text(`Fecha: ${new Date(turno.createdAt).toLocaleString()}`);
    doc.end();
    doc.pipe(res);
  } catch (error) {
    console.error("Error generando ticket:", error);
    res.status(500).json({ msg: "Error generando el ticket" });
  }
};

//Actualizar turno
exports.actualizarTurno = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const turno = await Turno.findByIdAndUpdate(
      id,
      { estado },
      { new: true }
    ).populate("pacienteId servicioId");

    if (!turno) {
      return res.status(404).json({ message: "Turno no encontrado" });
    }

    res.json({ turno });
  } catch (error) {
    console.error("Error actualizando turno:", error);
    res.status(500).json({ message: "Error del servidor" });
  }
};

//Obtener resumen de estados de turnos
exports.obtenerResumenTurnos = async (req, res) => {
  try {
    const pendientes = await Turno.countDocuments({ estado: "pendiente" });
    const enAtencion = await Turno.countDocuments({ estado: "en atencion" });
    const atendidos = await Turno.countDocuments({ estado: "atendido" });

    res.json({ pendientes, enAtencion, atendidos });
  } catch (err) {
    console.error("Error obteniendo resumen de turnos:", err);
    res.status(500).json({ error: "Error al obtener resumen de turnos" });
  }
};

//Finalizar turno
exports.finalizarTurno = async (req, res) => {
  try {
    const { id } = req.params;

    // Actualiza el estado del turno
    const turno = await Turno.findByIdAndUpdate(
      id,
      { estado: "Atendido", updatedAt: new Date() },
      { new: true }
    );

    if (!turno) {
      return res.status(404).json({ message: "Turno no encontrado" });
    }

    res.json({
      message: "Turno finalizado correctamente",
      turno,
    });
  } catch (error) {
    console.error("Error al finalizar turno:", error);
    res.status(500).json({ message: "Error al finalizar turno" });
  }
};
