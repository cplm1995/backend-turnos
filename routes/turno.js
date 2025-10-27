//Rutas para articulos
const express = require('express');
const router = express.Router();
const turnosController = require('../controllers/turnosController');

// api/turnos
router.post("/", turnosController.crearTurno);
router.get("/", turnosController.obtenerTurnosDelDia);
router.put("/:id", turnosController.actualizarTurno);
router.get("/ticket/:id", turnosController.generarTicket);
router.get("/resumen", turnosController.obtenerResumenTurnos);
router.put("/:id/finalizar", turnosController.finalizarTurno);


module.exports = router;