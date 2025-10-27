const mongoose = require('mongoose');

const UsuarioSchema = mongoose.Schema({
    nombrecompleto: {
        type: String,
        required: true,
    },
    username: {
        type: String,
        required: true,
    },
    password: {
        type: String,
        required: true,
    },
    rol: {
        type: String,
        enum: ["admin", "usuario"],// se puede agregar más
        default: "usuario",
    },
    fechaCreacion: {
        type: Date,
        default: Date.now()
    }

});

module.exports = mongoose.model('Usuarios', UsuarioSchema);