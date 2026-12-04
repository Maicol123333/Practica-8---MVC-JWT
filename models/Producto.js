// Modelo de Producto: define la estructura y validaciones del documento
const mongoose = require('mongoose')

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: true },       
    descripcion: { type: String, required: true },  
    precio: { type: Number, required: true, min: 0 } 
})

// Crea el modelo "Producto" (la colección en MongoDB será "productos")
module.exports = mongoose.model('Producto', productoSchema)