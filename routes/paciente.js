const express = require("express");
const router = express.Router();
const pacienteController = require("../controllers/pacienteController");


// GET obtener paciente
router.get("/:documento", pacienteController.obtenerPacientePorDocumento);

// POST crear prestamo
router.post("/", pacienteController.crearPaciente);

// PUT actualizar paciente
router.put("/:id", pacienteController.actualizarPaciente);

// GET obtener paciente por ID
router.get("/:id", pacienteController.obtenerPacientes);



module.exports = router;