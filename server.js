const express = require('express');
const cors = require('cors');
const conectarDB = require('./config/db');
const path = require('path'); 

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Conectar DB
conectarDB();

// Rutas API
app.use('/api/usuarios', require('./routes/usuario'));
app.use('/api/auth', require('./routes/auth'));
app.use("/api/turnos", require("./routes/turno"));
app.use("/api/servicios", require("./routes/servicio"));
app.use("/api/pacientes", require("./routes/paciente"));
//app.use('/api/dashboard', require('./routes/dashboard'));

// Servir frontend (React en dist)
/*app.use(express.static(path.join(__dirname, "../simpleGest/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../simpleGest/dist/index.html"));
});
*/
// Levantar servidor accesible en red

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
