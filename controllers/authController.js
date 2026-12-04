// Controlador de autenticación: contiene la lógica de los usuarios
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST - Registrar un nuevo usuario
const registro = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Validar que lleguen los tres campos obligatorios como texto
        const campos = [nombre, email, password]
        if (campos.some((campo) => typeof campo !== 'string' || !campo)) {
            return res.status(400).json({ mensaje: 'Nombre, email y password son obligatorios' })
        }

        // Comprobar que el email no esté registrado
        const usuarioExistente = await Usuario.findOne({ email })
        if (usuarioExistente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Encriptar la contraseña antes de guardar
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // Responder sin la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        // Código 11000: el índice único detectó un email repetido
        if (error.code === 11000) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

// POST - Iniciar sesión
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        // Validar que lleguen los dos campos obligatorios como texto
        const campos = [email, password]
        if (campos.some((campo) => typeof campo !== 'string' || !campo)) {
            return res.status(400).json({ mensaje: 'Email y password son obligatorios' })
        }

        const usuario = await Usuario.findOne({ email })

        // Comparar la contraseña recibida con la encriptada
        const passwordCorrecta = usuario && await bcrypt.compare(password, usuario.password)

        // Mismo mensaje en ambos casos para no revelar si el email está registrado
        if (!passwordCorrecta) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Generar el token, válido durante 1 hora
        const token = jwt.sign({ id: usuario._id }, process.env.JWT_SECRET, { expiresIn: '1h' })

        // Responder sin la contraseña
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

module.exports = { registro, login }
