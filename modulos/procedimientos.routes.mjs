// Importamos Router de Express
import { Router } from 'express';
// Importamos los controladores de procedimientos
import { analizarBiblioteca, generarResumenBiblioteca } from '../controllers/libros.controller.mjs';
// Importamos el middleware de autenticación para la API
import { autenticarAPI } from '../middlewares/autenticar.mjs';

const router = Router();

// GET /ejecutar-analisis-biblioteca — analiza géneros y libro más largo (requiere token)
router.get('/ejecutar-analisis-biblioteca', autenticarAPI, analizarBiblioteca);

// GET /generar-resumen-biblioteca — estadísticas generales (requiere token)
router.get('/generar-resumen-biblioteca', autenticarAPI, generarResumenBiblioteca);

export default router;
