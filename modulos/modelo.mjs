// Importamos el pool de conexión a la base de datos
import pool from './db.mjs';

/**
 * Busca un usuario en la base de datos por su nombre de usuario.
 * Devuelve el objeto usuario con su contraseña hasheada, o null si no existe.
 */
export async function buscarUsuarioPorNombre(nombreUsuario) {
    try {
        // Ejecutamos la consulta con parámetro para evitar inyección SQL
        const resultado = await pool.query(
            'SELECT * FROM usuarios WHERE nombre_usuario = $1',
            [nombreUsuario]
        );

        // Si encontró al menos un registro, devolvemos el primero
        if (resultado.rows.length > 0) {
            return resultado.rows[0];
        }

        // Si no existe el usuario, devolvemos null
        return null;

    } catch (error) {
        // Propagamos el error para que lo maneje el controlador
        throw new Error('Error al consultar la base de datos: ' + error.message);
    }
}
