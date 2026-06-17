// Importamos el cliente de PostgreSQL y dotenv para leer las variables de entorno
import pkg from 'pg';
import dotenv from 'dotenv';

// Cargamos las variables definidas en el archivo .env
dotenv.config();

// Desestructuramos Pool desde el paquete pg
const { Pool } = pkg;

// Creamos el pool de conexiones usando las variables de entorno
const pool = new Pool({
    host:     process.env.DB_HOST,
    port:     process.env.DB_PORT,
    database: process.env.DB_NOMBRE,
    user:     process.env.DB_USUARIO,
    password: process.env.DB_CONTRASENA,
});

// Exportamos el pool para usarlo en los modelos
export default pool;
