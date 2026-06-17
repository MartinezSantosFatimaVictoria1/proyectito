const btnReservar = document.getElementById('btnReservar');
const destinoInput = document.getElementById('destino');
const resultado = document.getElementById('resultadoReserva');
const mensaje = document.getElementById('mensaje');

// Lista de destinos permitidos
const destinosPermitidos = ["HOTELES", "CABAÑAS", "MEXICO", "ESPAÑA", "JAPON"];

btnReservar.addEventListener('click', () => {
    // Convertimos a mayúsculas para que no importe si escriben "hoteles" o "HOTELES"
    const inputUsuario = destinoInput.value.trim().toUpperCase();

    // 1. CONSOLE.ERROR: Validación estricta
    if (!destinosPermitidos.includes(inputUsuario)) {
        console.error("Error: El destino ingresado no está en nuestra lista de servicios.");
        alert("Lo sentimos, solo puedes buscar: Hoteles, Cabañas, o países como México, España y Japón.");
        resultado.classList.add('hidden'); // Ocultar si hubo error
        return; 
    }

    // 2. CONSOLE.LOG: Si pasa la validación
    console.log("Búsqueda válida procesada para:", inputUsuario);

    // 3. CONSOLE.INFO: Registro técnico
    console.info("Acción realizada por el usuario a las: " + new Date().toLocaleTimeString());

    // Mostrar resultado
    mensaje.textContent = `¡Excelente elección! Tenemos disponibilidad en ${inputUsuario}.`;
    resultado.classList.remove('hidden');
});