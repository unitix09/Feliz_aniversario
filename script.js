// La lluvia de fondo empieza automáticamente desde que carga la página
window.onload = function() {
    // Genera una gota cada 200 milisegundos (efecto continuo y abundante)
    setInterval(crearElementoLluvia, 200);
};

function crearElementoLluvia() {
    const contenedorLluvia = document.getElementById("lluvia-contenedor");
    if (!contenedorLluvia) return;

    const elemento = document.createElement("div");
    elemento.classList.add("elemento-caida");

    // Alterna entre textos e íconos para que sea variado
    const opciones = ["Te amo ❤️", "💖", "Te amo", "💕", "✨", "❤️"];
    elemento.innerText = opciones[Math.floor(Math.random() * opciones.length)];

    // Posición horizontal aleatoria (0% a 100% del ancho)
    elemento.style.left = Math.random() * 100 + "vw";

    // Tamaños variados para dar profundidad
    const tamaño = Math.random() * 14 + 16; // entre 16px y 30px
    elemento.style.fontSize = tamaño + "px";

    // Velocidad de caída aleatoria (entre 4 y 8 segundos)
    const duracion = Math.random() * 4 + 4;
    elemento.style.animationDuration = duracion + "s";

    contenedorLluvia.appendChild(elemento);

    // Limpia el elemento del HTML cuando termina de caer para mantener la página rápida
    setTimeout(() => {
        elemento.remove();
    }, duracion * 1000);
}

// Función que abre la carta y reproduce la música al hacer clic en el corazón
function mostrarMensaje() {
    let carta = document.getElementById("carta");
    carta.style.display = "block";

    let musica = document.getElementById("musica");
    if (musica) {
        musica.play();
    }
}