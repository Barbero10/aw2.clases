// Importamos jsonwebtoken para verificar el token
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

// Cargamos las variables de entorno
dotenv.config();

/**
 * Middleware de autenticación para endpoints de la API.
 * Verifica que la cookie "token" exista y contenga un JWT válido.
 * Si no hay token o es inválido, responde con error 401.
 */
export function autenticarAPI(req, res, next) {

    // Obtenemos el token desde la cookie llamada "token"
    const token = req.cookies?.token;

    // Si no hay cookie con token, bloqueamos el acceso
    if (!token) {
        return res.status(401).json({ mensaje: 'Acceso denegado. Debes iniciar sesión.' });
    }

    try {
        // Verificamos el token usando la clave secreta del .env
        const datos = jwt.verify(token, process.env.JWT_SECRETO);

        // Guardamos los datos del usuario en el request para uso posterior
        req.usuario = datos;

        // Token válido: continuamos con el controlador
        next();

    } catch (error) {
        // El token es inválido o expiró
        return res.status(401).json({ mensaje: 'Token inválido o expirado. Iniciá sesión nuevamente.' });
    }
}

/**
 * Middleware de autenticación para páginas web.
 * Si no hay token válido, redirige al login en vez de devolver JSON.
 */
export function autenticarPagina(req, res, next) {

    const token = req.cookies?.token;

    // Si no hay cookie, redirigimos al login
    if (!token) {
        return res.redirect('/login');
    }

    try {
        // Verificamos el token
        const datos = jwt.verify(token, process.env.JWT_SECRETO);
        req.usuario = datos;
        next();

    } catch (error) {
        // Token inválido: redirigimos al login
        return res.redirect('/login');
    }
}
