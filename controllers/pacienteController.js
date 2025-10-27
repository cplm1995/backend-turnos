
const Paciente = require("../models/Paciente");
//const Servicio = require("../models/ServicioBase");

// Crear nuevo paciente
exports.crearPaciente = async (req, res) => {
  try {
    const { nombre, documento } = req.body;

    if (!nombre || !documento) {
      return res.status(400).json({ msg: "Nombre y documento son obligatorios" });
    }

    // Verificar si ya existe
    const existente = await Paciente.findOne({ documento });
    if (existente) {
      return res.status(400).json({ msg: "El paciente ya existe" });
    }

    const nuevo = new Paciente({ nombre, documento });
    await nuevo.save();

    res.json({ msg: "Paciente creado correctamente", paciente: nuevo });
  } catch (error) {
    console.error("Error al crear paciente:", error);
    res.status(500).send("Error en el servidor al crear el paciente");
  }
};

// 📌 Buscar paciente por documento
exports.obtenerPacientePorDocumento = async (req, res) => {
  try {
    const { documento } = req.params;
    const paciente = await Paciente.findOne({ documento });

    if (!paciente) {
      return res.status(404).json({ msg: "Paciente no encontrado" });
    }

    res.json(paciente);
  } catch (error) {
    console.error("Error al buscar paciente:", error);
    res.status(500).send("Error en el servidor al buscar paciente");
  }
};

// 📌 Obtener todos los pacientes
exports.obtenerPacientes = async (req, res) => {
  try {
    const pacientes = await Paciente.find();
    res.json(pacientes);
  } catch (error) {
    console.error("Error al obtener pacientes:", error);
    res.status(500).send("Error al obtener pacientes");
  }
};

// 📌 Actualizar paciente
exports.actualizarPaciente = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, telefono, direccion } = req.body;

    const paciente = await Paciente.findById(id);
    if (!paciente) {
      return res.status(404).json({ msg: "Paciente no encontrado" });
    }

    paciente.nombre = nombre || paciente.nombre;
    paciente.telefono = telefono || paciente.telefono;
    paciente.direccion = direccion || paciente.direccion;

    await paciente.save();
    res.json({ msg: "Paciente actualizado correctamente", paciente });
  } catch (error) {
    console.error("Error al actualizar paciente:", error);
    res.status(500).send("Error al actualizar paciente");
  }
};