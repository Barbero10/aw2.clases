// Importamos el array "bibliotecas" desde el módulo libros.mjs
// Este archivo contiene los datos que va a consumir la API

import {bibliotecas}from "../datos/libros.mjs"


// Endpoint GET para devolver todos los libros de la biblioteca
// Se responde con código 200 indicando que la consulta fue exitosa
export function obtenerlibros(req,res){
res.status(200).json(bibliotecas)
}

// Creamos la función para obtener el libro por Id
export function obtenerIdLibro(req, res) {

    // Declaramos la variable id_producto y le asignamos la propiedad params con el parámetro del id
    const id_libro = parseInt(req.params.id)

    // Filtramos el array de bibliotecas para encontrar coincidencias por ID
    const FiltradosPorIdLibros = bibliotecas.filter((biblioteca) => {

        // Comparamos estrictamente si el id del producto es igual a un número que corresponde al parámetro Id
        return id_libro === Number(biblioteca.id)
    })

    // Nos aseguramos de que el libro exista
    if (FiltradosPorIdLibros.length > 0) {

          // Si existe, devolvemos el libro encontrado con estado HTTP 200
        res.status(200).json(FiltradosPorIdLibros)

    } else {
        const respuesta = {
       // Si no existe, devolvemos un mensaje de error con estado 404
            mensaje: 'Libro no encontrado'
        }
        res.status(404).json(respuesta)
    }
}

// Procedimiento avanzado: Análisis por categorías y búsqueda de extremos
export function analizarBiblioteca(req, res) {
    
       // Creamos un objeto vacío para almacenar la cantidad de libros por género
    const librosPorGenero = {}; 

       // Inicializamos la variable con el primer libro del array
    // Esto se utiliza para comparar cuál tiene más páginas
    let libroMasLargo = bibliotecas[0]; 

    // Recorremos todos los libros usando forEach
    bibliotecas.forEach(libro => {
        // Agrupación por Género
        if (librosPorGenero[libro.genero]) {
            librosPorGenero[libro.genero]++;
        } else {
            librosPorGenero[libro.genero] = 1;
        }
        // Búsqueda del libro más largo
        if (libro.paginas > libroMasLargo.paginas) {
            libroMasLargo = libro;
        }
    });
  
    // Creamos el objeto de respuesta final
    // Incluye estadísticas y el libro destacado
    const respuesta = {
        mensaje: "Análisis avanzado de biblioteca completado",
        distribucion_por_genero: librosPorGenero,
        destacado: {
            titulo: libroMasLargo.titulo,
            paginas: libroMasLargo.paginas
        }
    };
    res.status(200).json(respuesta);
}




// Procedimiento personalizado para analizar información de los libros
export function procesarEstadisticasBiblioteca(req, res) {

    // Variables acumuladoras para guardar estadísticas generales
    let sumaPaginas = 0
    let cantidadLibrosCompletos = 0


    // Recorremos todos los libros y generamos un nuevo array procesado
    const bibliotecaActualizada = bibliotecas.map(libro => {

        // Acumulamos la cantidad total de páginas
        sumaPaginas += libro.paginas


        // Verificamos libros con muchas páginas
        if (libro.paginas > 400) {
            cantidadLibrosCompletos++
        }


        // Variable para asignar una categoría de lectura
        let nivelLectura = ""


        // Clasificación personalizada según la cantidad de páginas
        if (libro.paginas <= 120) {

            nivelLectura = "Lectura rápida"

        } else if (libro.paginas <= 250) {

            nivelLectura = "Lectura ligera"

        } else if (libro.paginas <= 450) {

            nivelLectura = "Lectura moderada"

        } else {

            nivelLectura = "Lectura avanzada"
        }


        // Retornamos un nuevo objeto con información agregada
        return {
            ...libro,
            categoria_lectura: nivelLectura
        }
    })


    // Creamos el objeto de respuesta final
    const respuesta = {

        mensaje: "Las estadísticas de la biblioteca fueron generadas correctamente",

        total_libros: bibliotecas.length,

        total_paginas_acumuladas: sumaPaginas,

        libros_grandes: cantidadLibrosCompletos,

        promedio_paginas_libros: (sumaPaginas / bibliotecas.length).toFixed(2),

        biblioteca_procesada: bibliotecaActualizada
    }


    // Respondemos al cliente con código HTTP 200
    res.status(200).json(respuesta)
}