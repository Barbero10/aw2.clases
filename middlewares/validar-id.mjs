/**
 * Middleware que valida que el parámetro :id de la URL sea un número entero válido.
 * Si no lo es, responde con error 400 antes de llegar al controlador.
 */
export function validarId(req, res, next) {

    // Convertimos el parámetro recibido a número
    const id = Number(req.params.id);

    // Verificamos si el valor ingresado no es un número válido
    if (isNaN(id)) {
        return res.status(400).json({ mensaje: 'El ID debe ser un número válido' });
    }

    // Si la validación es correcta, continuamos hacia la siguiente función
    next();
}
