// Para validar el número de ID en la URL

export function validarId(req, res, next) {

     // Convertimos el parámetro recibido a número
    const id = Number(req.params.id);

        // Verificamos si el valor ingresado no es un número válido
    if (isNaN(id)) {

         // Si el ID es inválido, devolvemos error 400
        return res.status(400).json({ mensaje: 'El ID debe ser un número' });
    }

        // Si la validación es correcta, continúa hacia la siguiente función
    next();
}
// Para validar los datos cuando creas un libro
export function validarLibro(req, res, next) {


    // Extraemos los datos enviados en el body de la petición
    const { titulo, autor, paginas } = req.body;


    // Validamos que los campos obligatorios existan
    if (!titulo || !autor || !paginas) {

               // Si falta algún dato, devolvemos error 400
        return res.status(400).json({ mensaje: 'Faltan campos obligatorios' });
    }

        // Si todos los datos son válidos, continúa la ejecución
    next();
}