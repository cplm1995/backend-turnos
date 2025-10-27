const Usuario = require("../models/Usuario");

/*exports.crearUsuario = async (req, res) => {
    
    try {
        
        const {nombrecompleto, username, password, rol} = req.body;
      
        const hashedPassword = await bcrypt.hash(password, 10);

        
        //Creamos nuestro usuario
        const nuevoUsuario = new Usuario({
            nombrecompleto,
            username,
            password: hashedPassword,
            rol,
        });
     

        await nuevoUsuario.save();

        res.status(201).json({message: 'Usuario creado exitosamente'})

    } catch (error) {
        console.log(error);
        res.status(500).send({message: 'Hubo un error al crear el usuario'});
    }
}*/

exports.obtenerUsuarios = async (req, res) => {
  try {
    const usuario = await Usuario.find();
    res.json(usuario);
  } catch (error) {
    console.log(error);
    res.status(500).send("Hubo un error");
  }
};
