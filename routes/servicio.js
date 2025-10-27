//Rutas para servicio
const express = require('express');
const router = express.Router();
const servicioController = require('../controllers/servicioController');

// ==============
// Api servicios
// ==============

// Crear un servicio (solicitud de turno)
router.post('/', servicioController.crearServicio);

// Obtener todos los servicios (con paginación)
router.get('/', servicioController.obtenerTodosLosServicios );

// Obtener un servicio específico (opcional)
router.get('/:id', servicioController.obtenerServicioPorId);

// Actualizar un servicio, se marca como atendido
router.put('/:id', servicioController.actualizarServicio);

// Eliminar un servicio
router.delete('/:id', servicioController.eliminarServicio);


module.exports = router;