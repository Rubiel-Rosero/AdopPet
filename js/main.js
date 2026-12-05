/* ==========================================================================
   ADOPPET - ARCHIVO PRINCIPAL DE JAVASCRIPT (main.js)
   Laboratorio No. 3 - Fundamentos Web UNIAJC
   JavaScript puro, sin librerías externas.
   Secciones:
     1. Modo oscuro / claro
     2. Validación del formulario de contacto   (pendiente)
     3. Botón "Volver arriba"                   (pendiente)
   ========================================================================== */


/* ==========================================================================
   SECCIÓN 1 - MODO OSCURO / CLARO (DARK MODE TOGGLE)
   --------------------------------------------------------------------------
   Idea general:
   - El modo oscuro se activa agregando la clase "modo-oscuro" al <body>.
     Todos los colores oscuros están en css/dark-mode.css, así estilos.css
     del Laboratorio 2 queda intacto.
   - La preferencia se guarda en localStorage con la clave "tema", para que
     al recargar o cambiar de página se aplique automáticamente.
   - El botón se crea con JavaScript dentro del header, para no modificar la
     estructura HTML del Laboratorio 1 en ninguna de las seis páginas.
   ========================================================================== */

// Nombre de la clave en localStorage y de la clase CSS.
// Se guardan en constantes para no repetir texto y evitar errores de escritura.
const CLAVE_TEMA = "tema";
const CLASE_MODO_OSCURO = "modo-oscuro";

/**
 * Aplica el tema guardado en localStorage apenas carga la página.
 * Se ejecuta primero para que el usuario vea su preferencia sin tener
 * que volver a pulsar el botón cada vez que recarga o navega.
 */
function aplicarTemaGuardado() {
    const temaGuardado = localStorage.getItem(CLAVE_TEMA);

    if (temaGuardado === "oscuro") {
        document.body.classList.add(CLASE_MODO_OSCURO);
    } else {
        document.body.classList.remove(CLASE_MODO_OSCURO);
    }
}

/**
 * Crea el botón de cambio de tema y lo agrega al header.
 * Se crea con createElement() y appendChild() para no tocar el HTML
 * del Laboratorio 1; así el botón aparece igual en todas las páginas.
 * Devuelve el botón creado para poder asignarle el evento click.
 */
function crearBotonTema() {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.id = "boton-tema";
    boton.className = "boton-tema";

    // Se ubica junto a "Notificación" y "Mi cuenta". Si una página no tuviera
    // ese contenedor, se agrega directamente al header como respaldo.
    const contenedor = document.querySelector("header .acciones-usuario") || document.querySelector("header");
    contenedor.appendChild(boton);

    return boton;
}

/**
 * Actualiza el ícono y el texto accesible del botón según el tema actual.
 * Si está en modo oscuro muestra ☀️ (para volver a claro);
 * si está en modo claro muestra 🌙 (para pasar a oscuro).
 */
function actualizarBotonTema(boton) {
    if (document.body.classList.contains(CLASE_MODO_OSCURO)) {
        boton.textContent = "☀️";
        boton.setAttribute("aria-label", "Activar modo claro");
        boton.title = "Activar modo claro";
    } else {
        boton.textContent = "🌙";
        boton.setAttribute("aria-label", "Activar modo oscuro");
        boton.title = "Activar modo oscuro";
    }
}

/**
 * Alterna entre modo claro y oscuro cuando el usuario hace clic.
 * classList.toggle() agrega la clase si no está y la quita si ya está;
 * después se guarda el nuevo valor en localStorage para recordarlo.
 */
function alternarTema(boton) {
    document.body.classList.toggle(CLASE_MODO_OSCURO);

    if (document.body.classList.contains(CLASE_MODO_OSCURO)) {
        localStorage.setItem(CLAVE_TEMA, "oscuro");
    } else {
        localStorage.setItem(CLAVE_TEMA, "claro");
    }

    actualizarBotonTema(boton);
}

/**
 * Punto de entrada del modo oscuro: aplica la preferencia guardada,
 * crea el botón y le asigna el evento click con addEventListener.
 */
function iniciarModoOscuro() {
    aplicarTemaGuardado();

    const botonTema = crearBotonTema();
    actualizarBotonTema(botonTema);

    botonTema.addEventListener("click", function () {
        alternarTema(botonTema);
    });
}

iniciarModoOscuro();


/* ==========================================================================
   SECCIÓN 2 - VALIDACIÓN DEL FORMULARIO DE CONTACTO
   (Se implementará en la siguiente entrega.)
   ========================================================================== */


/* ==========================================================================
   SECCIÓN 3 - BOTÓN "VOLVER ARRIBA"
   (Se implementará en la siguiente entrega.)
   ========================================================================== */
