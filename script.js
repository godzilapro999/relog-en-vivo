function actualizarHora() {
    const ahora = new Date();
    const hora = ahora.toLocaleTimeString();
    document.getElementById("hora").textContent = hora;
}

// Actualiza cada segundo
setInterval(actualizarHora, 1000);

// Llamamos una vez al inicio
actualizarHora();
