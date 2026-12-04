// Cargar las variables de entorno del archivo .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Conectado a MongoDB'))
    .catch((error) => console.error('Error al conectar a MongoDB:', error.message))

// Montar las rutas de productos
app.use('/productos', require('./routes/productoRoutes'))

// Montar las rutas de autenticación
app.use('/auth', require('./routes/authRoutes'))

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
