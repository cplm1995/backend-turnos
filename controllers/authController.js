const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const Usuario = require("../models/Usuario");

// Registro
exports.register = async (req, res) => {
  try {
    const { nombrecompleto, username, password, rol } = req.body;

    console.log("📥 Datos recibidos:", req.body);

    const hashedPassword = await bcrypt.hash(password, 10);

    const nuevoUsuario = new Usuario({
      nombrecompleto,
      username,
      password: hashedPassword,
      rol,
    });

    await nuevoUsuario.save();

    res.status(201).json({
      message: "Usuario registrado correctamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar usuario" });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await Usuario.findOne({ username });

    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado" });

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return res.status(401).json({ message: "Contraseña incorrecta" });

    const token = jwt.sign({ id: user._id, rol: user.rol }, "tu_secreto_jwt", {
      expiresIn: "30m",
    });

    res.json({
      token,
      user: {
        nombrecompleto: user.nombrecompleto,
        username: user.username,
        rol: user.rol,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error en el login" });
  }
};
