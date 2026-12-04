// Modelo de Usuario: define la estructura y validaciones del documento
const mongoose = require('mongoose')

const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true }, // no se repite
    password: { type: String, required: true }             // se guarda encriptada
})

// Crea el modelo "Usuario" (la colección en MongoDB será "usuarios")
module.exports = mongoose.model('Usuario', usuarioSchema)
