// Función para cambiar el color de un elemento a uno aleatorio (Verde, Azul o Rojo)
function cambiarColorAleatorio(evento) {
    // Arreglo con los 3 colores requeridos por la lección
    const colores = ['green', 'blue', 'red'];
    
    // Generamos un índice aleatorio entre 0 y 2
    const indiceAleatorio = Math.floor(Math.random() * colores.length);
    
    // Obtenemos el color seleccionado al azar
    const colorElegido = colores[indiceAleatorio];
    
    // Le aplicamos el color al h5 que recibió el clic
    evento.target.style.color = colorElegido;
}

// Seleccionamos absolutamente TODOS los h5 de la página
const etiquetasH5 = document.querySelectorAll('h5');

// Le asignamos el evento de clic a cada uno de ellos para que sea repetible
etiquetasH5.forEach(h5 => {
    h5.addEventListener('click', cambiarColorAleatorio);
});
