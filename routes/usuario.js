//Rutas para producto
const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');

// api/empleados
//router.post('/', usuarioController.crearUsuario);
router.get('/', usuarioController.obtenerUsuarios);
//router.put('/:id', empleadoController.actualizarEmpleado);
//router.get('/:id', empleadoController.obtenerEmpleados);
//router.delete('/:id', empleadoController.eliminarEmpleado); //

module.exports = router;