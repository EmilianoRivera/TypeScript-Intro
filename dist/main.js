"use strict";
// Obtenemos el elemento del DOM donde mostraremos el saludo
const saludoElement = document.getElementById('saludo');
const boton = document.getElementById('btnSaludar');
// Mensaje que usaremos
const mensaje = "¡Hola Mundo desde TypeScript! 🚀";
// Función para actualizar el saludo
function mostrarSaludo() {
    saludoElement.textContent = mensaje;
    // Agregamos una clase para animación opcional (definida en CSS)
    saludoElement.style.transform = "scale(1.1)";
    setTimeout(() => {
        saludoElement.style.transform = "scale(1)";
    }, 200);
}
// Mostrar mensaje inicial automáticamente
mostrarSaludo();
// Agregar evento al botón para volver a saludar (opcional)
boton.addEventListener('click', mostrarSaludo);
