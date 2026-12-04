// Middleware de autenticación: protege las rutas que requieren un token válido
const jwt = require('jsonwebtoken')

const verificarToken = (req, res, next) => {
    // 1. Leer el encabezado Authorization de la petición
    const encabezado = req.headers.authorization

    // 2. Debe existir y tener el formato "Bearer <token>"
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Falta el token de autenticacion' })
    }

    // 3. Extraer el token (lo que va después de "Bearer ")
    const token = encabezado.slice('Bearer '.length).trim()

    try {
        // 4. Verificar la firma y la expiración con el secreto del .env
        // 5. Guardar los datos del token para usarlos más adelante
        req.usuario = jwt.verify(token, process.env.JWT_SECRET)
    } catch (error) {
        // El token es inválido o ya expiró
        return res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }

    // 6. Todo correcto: continuar con el controlador
    next()
}

module.exports = verificarToken
