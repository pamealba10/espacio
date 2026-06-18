// planeta.js - Catálogo de planetas, lunas y exoplanetas usados por la aplicación.

// Arreglo con la información que se muestra y consulta desde index.js.
const planetas = [
  {
    nombre: "Titán",
    descripcion: "La luna más grande de Saturno, con lagos de metano y una atmósfera densa.",
    descubiertoEn: "1655",
    tipo: "Luna",
    distanciaTierra: "1,200 millones km",
    diametro: "5,150 km"
  },
  {
    nombre: "Próxima Centauri b",
    descripcion: "Un exoplaneta rocoso en la zona habitable de su estrella, Próxima Centauri.",
    descubiertoEn: "2016",
    tipo: "Exoplaneta",
    distanciaTierra: "4.24 años luz",
    diametro: "1.3 veces la Tierra"
  },
  {
    nombre: "Kepler-452b",
    descripcion: "Conocido como la 'prima mayor' de la Tierra, orbita una estrella similar al Sol.",
    descubiertoEn: "2015",
    tipo: "Exoplaneta",
    distanciaTierra: "1,400 años luz",
    diametro: "1.6 veces la Tierra"
  },
  {
    nombre: "Marte",
    descripcion: "El planeta rojo, con montañas y cañones, objetivo principal de exploración humana.",
    descubiertoEn: "Antigüedad",
    tipo: "Planeta rocoso",
    distanciaTierra: "225 millones km",
    diametro: "6,779 km"
  },
  {
    nombre: "Europa",
    descripcion: "Luna de Júpiter con un océano subterráneo que podría albergar vida.",
    descubiertoEn: "1610",
    tipo: "Luna",
    distanciaTierra: "628 millones km",
    diametro: "3,122 km"
  }
];

// Devuelve todos los registros que pertenecen al tipo solicitado.
function obtenerPorTipo(tipo) {
  return planetas.filter(planeta => planeta.tipo === tipo);
}

// Busca un registro por nombre sin importar mayúsculas o minúsculas.
function buscarPorNombre(nombre) {
  return planetas.find(planeta => 
    planeta.nombre.toLowerCase() === nombre.toLowerCase()
  );
}

// Expone el catálogo y las funciones de consulta para otros archivos.
module.exports = { planetas, obtenerPorTipo, buscarPorNombre };