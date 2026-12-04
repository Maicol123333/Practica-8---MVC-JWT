// Rutas de Producto: solo asocian cada método y ruta con su función del controlador
const express = require('express')
const {
    listarProductos,
    obtenerProductoPorId,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')
const verificarToken = require('../middlewares/auth')

const router = express.Router()

// Rutas públicas
router.get('/', listarProductos)
router.get('/:id', obtenerProductoPorId)

// Rutas protegidas: requieren un token válido
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router
