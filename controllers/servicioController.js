const Servicio = require("../models/Servicio");

// ====================================================
// CREAR SERVICIO (para registrar servicios ofrecidos por la IPS)
// ====================================================
exports.crearServicio = async (req, res) => {
  try {
    const { nombre, codigo } = req.body;

    if (!nombre || !codigo) {
      return res.status(400).json({ msg: "Nombre y código son obligatorios" });
    }

    const existe = await Servicio.findOne({ codigo });
    if (existe) {
      return res
        .status(400)
        .json({ msg: "Ya existe un servicio con este código" });
    }

    const nuevoServicio = new Servicio({ nombre, codigo });
    await nuevoServicio.save();

    res.status(201).json({
      msg: "Servicio registrado correctamente ",
      servicio: nuevoServicio,
    });
  } catch (error) {
    console.error("Error al crear el servicio:", error);
    res.status(500).send("Hubo un error al crear el servicio");
  }
};

// ====================================================
// OBTENER TODOS LOS SERVICIOS
// ====================================================
exports.obtenerTodosLosServicios = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const options = {
      page,
      limit,
      sort: { createdAt: -1 },
    };

    const servicios = await Servicio.paginate({}, options);
    res.json(servicios);
  } catch (error) {
    console.error("Error al obtener los servicios:", error);
    res.status(500).send("Hubo un error al obtener los servicios");
  }
};

// ====================================================
// OBTENER SERVICIO POR ID
// ====================================================
exports.obtenerServicioPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const servicio = await Servicio.findById(id);

    if (!servicio) {
      return res.status(404).json({ msg: "Servicio no encontrado" });
    }

    res.json(servicio);
  } catch (error) {
    console.error("Error al obtener el servicio:", error);
    res.status(500).send("Hubo un error al obtener el servicio");
  }
};

// ====================================================
// ACTUALIZAR SERVICIO
// ====================================================
exports.actualizarServicio = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, codigo } = req.body;

    let servicio = await Servicio.findById(id);
    if (!servicio) {
      return res.status(404).json({ msg: "Servicio no encontrado" });
    }

    servicio.nombre = nombre || servicio.nombre;
    servicio.codigo = codigo || servicio.codigo;

    await servicio.save();

    res.json({
      msg: "Servicio actualizado correctamente ",
      servicio,
    });
  } catch (error) {
    console.error(" Error al actualizar el servicio:", error);
    res.status(500).send("Hubo un error al actualizar el servicio");
  }
};

// ====================================================
// ELIMINAR SERVICIO
// ====================================================
exports.eliminarServicio = async (req, res) => {
  try {
    const { id } = req.params;

    const servicio = await Servicio.findById(id);
    if (!servicio) {
      return res.status(404).json({ msg: "Servicio no encontrado" });
    }

    await Servicio.findByIdAndDelete(id);
    res.json({ msg: "Servicio eliminado correctamente " });
  } catch (error) {
    console.error("Error al eliminar el servicio:", error);
    res.status(500).send("Hubo un error al eliminar el servicio");
  }
};
