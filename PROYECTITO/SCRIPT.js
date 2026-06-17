// Selección de elementos
const btnReservar = document.getElementById('btnReservar');
const destinoInput = document.getElementById('destino');
const resultado = document.getElementById('resultadoReserva');
const mensaje = document.getElementById('mensaje');

btnReservar.addEventListener('click', () => {
    const lugar = destinoInput.value.trim();

    // 1. CONSOLE.ERROR: Validación de campos vacíos
    if (lugar === "") {
        console.error("Error: El campo de destino está vacío.");
        alert("Por favor, ingresa un destino.");
        return;
    }

    // 2. CONSOLE.LOG: Registro de proceso exitoso
    console.log("Procesando búsqueda para:", lugar);

    // Simulación de reserva
    mensaje.textContent = `Buscando alojamientos en: ${lugar}... ¡Éxito!`;
    resultado.classList.remove('hidden');

    // 3. CONSOLE.INFO: Registro de información técnica
    const fecha = new Date().toLocaleTimeString();
    console.info(`Reserva iniciada por el sistema a las: ${fecha}`);
});