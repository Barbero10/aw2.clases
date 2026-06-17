// Importamos Express para crear el servidor y manejar las rutas
import express from 'express';

// Importamos los middlewares personalizados
// validarId se utiliza para verificar que el parámetro enviado sea válido
// validarLibro se usaría para validar datos de libros en caso de crear o modificar registros
import { validarId, validarLibro } from './middlewares/middleware.mjs'

// Importamos las funciones que contienen la lógica de cada endpoint
import { obtenerlibros, analizarBiblioteca, obtenerIdLibro,procesarEstadisticasBiblioteca } from './funciones/funciones-libros.mjs';

// Creamos la aplicación utilizando Express
const app = express();
// Permite que el servidor pueda interpretar datos en formato JSON enviados desde el cliente
app.use(express.json()); // Clave para que funcione req.body

// Declaramos el puerto donde se ejecutará el servidor
const PUERTO = 3000;


// Rutas de la Api Rest 


// Endpoint GET para obtener todos los libros
// Sigue el principio REST utilizando un recurso en plural
app.get("/api/v1/libros", obtenerlibros);


// Endpoint GET para obtener un libro por ID
// Se utiliza un parámetro dinámico (:id)
// Antes de ejecutar la función principal pasa por el middleware validarId
app.get("/api/v1/libros/:id", validarId, obtenerIdLibro);


// Endpoint orientado a procedimiento
// Realiza un análisis sobre los datos de la biblioteca
// Esta ruta no sigue completamente la estructura REST porque ejecuta un proceso específico
app.get("/ejecutar-analisis-biblioteca",analizarBiblioteca)

app.get("/procesar-estadisticas-biblioteca", procesarEstadisticasBiblioteca)


//aca iniciariamos el servidor

// Levantamos el servidor en el puerto definido
// Se muestra un mensaje en consola para confirmar que el servidor está funcionando
app.listen(PUERTO, () => {
    console.log(`Servidor en: http://localhost:${PUERTO}`);
});

