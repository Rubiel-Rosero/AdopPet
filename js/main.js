/* ==========================================================================
   Sección 1 - Modo oscuro / claro
   ========================================================================== */
const body = document.querySelector('body');
const btnCambiarTema = document.getElementById('btn-tema');

/**
 * Qué hace: Alterna la clase 'modo-oscuro' en el body, actualiza el texto del
 * botón y guarda la preferencia elegida en localStorage.
 * Por qué se implementó así: Se usa classList.toggle() para activar o desactivar
 * todos los estilos oscuros desde CSS de forma centralizada y localStorage para
 * conservar la preferencia del usuario al recargar o navegar entre páginas.
 */
function cambiarTema() {
    body.classList.toggle('modo-oscuro');
    const activo = body.classList.contains('modo-oscuro');

    if (activo) {
        btnCambiarTema.textContent = '☀️ Modo claro';
        localStorage.setItem('tema', 'oscuro');
    } else {
        btnCambiarTema.textContent = '🌙 Modo oscuro';
        localStorage.setItem('tema', 'claro');
    }
}

/**
 * Qué hace: Lee el tema guardado en localStorage al cargar la página y lo
 * aplica inmediatamente al body y al texto del botón.
 * Por qué se implementó así: Garantiza persistencia visual en todas las páginas
 * del portal evitando que el usuario tenga que volver a seleccionar su tema.
 */
function aplicarTemaGuardado() {
    if (localStorage.getItem('tema') === 'oscuro') {
        body.classList.add('modo-oscuro');
        if (btnCambiarTema) {
            btnCambiarTema.textContent = '☀️ Modo claro';
        }
    } else {
        body.classList.remove('modo-oscuro');
        if (btnCambiarTema) {
            btnCambiarTema.textContent = '🌙 Modo oscuro';
        }
    }
}

aplicarTemaGuardado();

if (btnCambiarTema) {
    btnCambiarTema.addEventListener('click', cambiarTema);
}

/* ==========================================================================
   Sección 2 - Validación del formulario de contacto
   ========================================================================== */
/* Espacio reservado para la validación del formulario de contacto */

/* ==========================================================================
   Sección 3 - Botón 'Volver arriba'
   ========================================================================== */
const btnVolverArriba = document.getElementById('volver-arriba');

/**
 * Qué hace: Muestra u oculta el botón 'Volver arriba' agregando o quitando
 * la clase 'visible' según la posición vertical del scroll (mayor a 300px).
 * Por qué se implementó así: Usar classList.add() y classList.remove() en lugar
 * de modificar estilos en línea permite aprovechar las transiciones CSS de
 * opacity y transform y mantener la separación entre lógica y diseño.
 */
function controlarBotonVolverArriba() {
    if (window.scrollY > 300) {
        btnVolverArriba.classList.add('visible');
    } else {
        btnVolverArriba.classList.remove('visible');
    }
}

/**
 * Qué hace: Desplaza suavemente la ventana hacia la parte superior de la página
 * cuando el usuario hace clic en el botón 'Volver arriba'.
 * Por qué se implementó así: Como el botón es un enlace (<a href="#">), se usa
 * event.preventDefault() para evitar un salto brusco o recarga del ancla y
 * window.scrollTo() con behavior: 'smooth' para lograr una transición fluida.
 */
function volverAlInicio(evento) {
    evento.preventDefault();
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

if (btnVolverArriba) {
    controlarBotonVolverArriba();
    window.addEventListener('scroll', controlarBotonVolverArriba);
    btnVolverArriba.addEventListener('click', volverAlInicio);
}
