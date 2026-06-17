// Importamos Router de Express
import { Router } from 'express';
// Importamos los controladores de vistas
import { mostrarLogin, mostrarLibros, mostrarLibro, mostrarProcedimiento } from '../controllers/vistas.controller.mjs';
// Importamos el middleware de autenticación para páginas (redirige al login si no hay sesión)
import { autenticarPagina } from '../middlewares/autenticar.mjs';

const router = Router();

// GET /login — página de inicio de sesión (pública, sin autenticación)
router.get('/login', mostrarLogin);

// GET /libros — listado de todos los libros (requiere sesión activa)
router.get('/libros', autenticarPagina, mostrarLibros);

// GET /libro?id=X — detalle de un libro individual (requiere sesión activa)
router.get('/libro', autenticarPagina, mostrarLibro);

// GET /procedimiento — página del procedimiento (requiere sesión activa)
router.get('/procedimiento', autenticarPagina, mostrarProcedimiento);

// GET / — redirige al login por defecto
router.get('/', (req, res) => res.redirect('/login'));

export default router;
