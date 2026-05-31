
const saludoElement = document.getElementById('saludo') as HTMLHeadingElement;
const boton = document.getElementById('btnSaludar') as HTMLButtonElement;

const mensaje: string = "¡Hola Mundo desde TypeScript!";

function mostrarSaludo(): void {
    saludoElement.textContent = mensaje;
    saludoElement.style.transform = "scale(1.1)";
    setTimeout(() => {
        saludoElement.style.transform = "scale(1)";
    }, 200);
}

// Mostrar mensaje inicial automáticamente
mostrarSaludo();

// Agregar evento al botón para volver a saludar (opcional)
boton.addEventListener('click', mostrarSaludo);