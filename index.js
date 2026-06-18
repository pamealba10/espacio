// index.js - Punto de entrada de la aplicación.
// Aquí se coordinan los mensajes de bienvenida, las consultas al catálogo y la impresión en consola.

const { planetas, obtenerPorTipo, buscarPorNombre } = require('./planeta');
const cowsay = require('cowsay'); // Se usa para mostrar el saludo en formato ASCII.

// Recorre el arreglo de planetas y muestra la información completa de cada registro.
function mostrarTodosLosPlanetas() {
  console.log('\n🚀 === REGISTRO DE PLANETAS DESCUBIERTOS === 🚀\n');
  console.log(`📊 Total de planetas/lunas registrados: ${planetas.length}\n`);
  
  planetas.forEach((planeta, index) => {
    console.log(`🌍 Planeta ${index + 1}: ${planeta.nombre}`);
    console.log(`   📝 Descripción: ${planeta.descripcion}`);
    console.log(`   🔭 Descubierto en: ${planeta.descubiertoEn}`);
    console.log(`   🏷️  Tipo: ${planeta.tipo}`);
    console.log(`   📏 Diámetro: ${planeta.diametro}`);
    console.log(`   🛸 Distancia desde Tierra: ${planeta.distanciaTierra}`);
    console.log('   ' + '─'.repeat(40));
  });
}

// Filtra el catálogo por tipo y muestra solo los elementos que coinciden.
function mostrarPorTipo(tipo) {
  const encontrados = obtenerPorTipo(tipo);
  
  if (encontrados.length === 0) {
    console.log(`\n❌ No se encontraron planetas del tipo "${tipo}"`);
    return;
  }
  
  console.log(`\n🔍 === PLANETAS TIPO "${tipo.toUpperCase()}" === 🔍\n`);
  encontrados.forEach(planeta => {
    console.log(`   🌍 ${planeta.nombre}`);
    console.log(`   📝 ${planeta.descripcion}`);
    console.log('   ' + '─'.repeat(30));
  });
}

// Busca un planeta por nombre y muestra su ficha detallada si existe.
function buscarYMostrar(nombre) {
  const planeta = buscarPorNombre(nombre);
  
  if (!planeta) {
    console.log(`\n❌ No se encontró el planeta "${nombre}"`);
    return;
  }
  
  console.log(`\n🔍 === INFORMACIÓN DETALLADA DE "${planeta.nombre}" === 🔍\n`);
  console.log(`   🌍 Nombre: ${planeta.nombre}`);
  console.log(`   📝 Descripción: ${planeta.descripcion}`);
  console.log(`   🔭 Descubierto: ${planeta.descubiertoEn}`);
  console.log(`   🏷️  Tipo: ${planeta.tipo}`);
  console.log(`   📏 Diámetro: ${planeta.diametro}`);
  console.log(`   🛸 Distancia: ${planeta.distanciaTierra}`);
}

// Genera un saludo decorativo. Si cowsay falla, usa un mensaje simple en consola.
function mostrarMensajeCosmico() {
  try {
    const mensaje = cowsay.say({
      text: "¡Bienvenido, Explorador Espacial! 🌟",
      e: "oO",
      T: "U "
    });
    console.log(mensaje);
  } catch (error) {
    console.log('🌟 ¡Bienvenido, Explorador Espacial! 🌟');
  }
}

// ================================
// EJECUCIÓN PRINCIPAL
// ================================

function main() {
  // Orden de ejecución de la demo principal.
  mostrarMensajeCosmico();
  
  // Muestra todo el catálogo disponible.
  mostrarTodosLosPlanetas();
  
  // Ejemplos de filtrado por tipo.
  mostrarPorTipo('Exoplaneta');
  mostrarPorTipo('Luna');
  
  // Ejemplo de búsqueda puntual.
  buscarYMostrar('Marte');
  
  // Mensaje final de cierre.
  console.log('\n🌟 ¡Misión completada! 🌟');
  console.log('📡 Continuaremos explorando el cosmos...\n');
}

// Ejecuta el programa cuando se corre el archivo directamente.
main();

// Exporta funciones para reutilizarlas desde otros módulos o pruebas.
module.exports = { 
  mostrarTodosLosPlanetas, 
  mostrarPorTipo, 
  buscarYMostrar 
};