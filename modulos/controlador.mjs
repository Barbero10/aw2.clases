// Importamos bcryptjs para comparar contraseñas hasheadas
import bcrypt from 'bcryptjs';
// Importamos jsonwebtoken para generar el token de acceso
import jwt from 'jsonwebtoken';
// Importamos dotenv para acceder a las variables de entorno
import dotenv from 'dotenv';
// Importamos el modelo que consulta usuarios en la base de datos
import { buscarUsuarioPorNombre } from '../models/usuario.model.mjs';

dotenv.config();

/**
 * Controlador de login.
 * Recibe usuario y contraseña desde el body del formulario.
 * Verifica las credenciales contra la BD y, si son válidas,
 * genera un JWT y lo almacena en una cookie HTTP-only.
 */
export async function login(req, res) {

    // Obtenemos las credenciales enviadas desde el formulario
    const { nombre_usuario, contrasena } = req.body;

    // Validamos que ambos campos vengan en la petición
    if (!nombre_usuario || !contrasena) {
        return res.status(400).render('login', {
            error: 'Por favor completá todos los campos.'
        });
    }

    try {
        // Buscamos el usuario en la base de datos
        const usuario = await buscarUsuarioPorNombre(nombre_usuario);

        // Si no existe el usuario, informamos el error
        if (!usuario) {
            return res.status(401).render('login', {
                error: 'Usuario o contraseña incorrectos.'
            });
        }

        // Comparamos la contraseña ingresada con el hash almacenado en la BD
        const contrasenaValida = await bcrypt.compare(contrasena, usuario.contrasena);

        // Si la contraseña no coincide, informamos el error
        if (!contrasenaValida) {
            return res.status(401).render('login', {
                error: 'Usuario o contraseña incorrectos.'
            });
        }

        // Generamos el token JWT con los datos del usuario
        const token = jwt.sign(
            { id: usuario.id, nombre_usuario: usuario.nombre_usuario },
            process.env.JWT_SECRETO,
            { expiresIn: process.env.JWT_EXPIRACION }
        );

        // Guardamos el token en una cookie HTTP-only para mayor seguridad
        // httpOnly impide que JavaScript del cliente acceda a la cookie
        res.cookie('token', token, {
            httpOnly: true,
            maxAge: 2 * 60 * 60 * 1000 // 2 horas en milisegundos
        });

        // Redirigimos al listado de libros tras el login exitoso
        res.redirect('/libros');

    } catch (error) {
        // Error inesperado del servidor
        console.error('Error en login:', error.message);
        res.status(500).render('login', {
            error: 'Error interno del servidor. Intentá de nuevo.'
        });
    }
}

/**
 * Controlador de cierre de sesión.
 * Elimina la cookie del token desde el servidor y redirige al login.
 */
export function cerrarSesion(req, res) {

    // Limpiamos la cookie del token, lo que invalida la sesión
    res.clearCookie('token');

    // Redirigimos al login
    res.redirect('/login');
}
