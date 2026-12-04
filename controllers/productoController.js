// Controlador de Producto: contiene la lógica de cada operación
const mongoose = require('mongoose')
const Producto = require('../models/Producto')

// Comprueba que el id tenga el formato de un ObjectId de MongoDB
const esIdValido = (id) => mongoose.isObjectIdOrHexString(id)

// GET - Listar todos los productos
const listarProductos = async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
}

// GET - Obtener un producto por id
const obtenerProductoPorId = async (req, res) => {
    try {
        // Si el id no tiene formato válido, responder 400
        if (!esIdValido(req.params.id)) {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        const producto = await Producto.findById(req.params.id)

        // Si el id es válido pero no existe, responder 404
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener el producto' })
    }
}

// POST - Crear nuevo producto
const crearProducto = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos obligatorios
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Nombre, descripcion y precio son obligatorios' })
        }

        // Guardar en MongoDB
        const nuevoProducto = await Producto.create({
            nombre,
            descripcion,
            precio: parseFloat(precio) // convertir el precio a número
        })

        res.status(201).json(nuevoProducto)
    } catch (error) {
        // Error de validación del schema
        res.status(400).json({ mensaje: 'Datos no validos' })
    }
}

// PUT - Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        // Si el id no tiene formato válido, responder 400
        if (!esIdValido(req.params.id)) {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        // Tomar los datos nuevos del cuerpo de la petición
        const { nombre, descripcion, precio } = req.body

        // Validar que lleguen los tres campos obligatorios
        if (!nombre || !descripcion || precio === undefined || precio === '') {
            return res.status(400).json({ mensaje: 'Nombre, descripcion y precio son obligatorios' })
        }

        // Actualizar en MongoDB: returnDocument devuelve el producto ya actualizado
        // y runValidators aplica las validaciones del schema
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio: parseFloat(precio) },
            { returnDocument: 'after', runValidators: true }
        )

        // Si el producto no existe, responder 404
        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        // Responder 200 con el producto ya actualizado
        res.status(200).json(productoActualizado)
    } catch (error) {
        // Datos que no cumplen el schema
        res.status(400).json({ mensaje: 'Datos no validos' })
    }
}

// DELETE - Eliminar producto
const eliminarProducto = async (req, res) => {
    try {
        // Si el id no tiene formato válido, responder 400
        if (!esIdValido(req.params.id)) {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

        // Si el producto no existe, responder 404
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        // Responder con un mensaje de confirmación y los datos del producto eliminado
        res.json({ mensaje: 'Producto eliminado', producto: productoEliminado })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al eliminar el producto' })
    }
}

module.exports = {
    listarProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
}
