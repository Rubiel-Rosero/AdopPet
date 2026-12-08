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
<<<<<<< HEAD
if(localStorage.getItem('tema') === 'oscuro'){
    body.classList.add('modo-oscuro');
    btnCambiarTema.textContent = 'Modo claro';
}else{
    body.classList.remove('modo-oscuro');
    btnCambiarTema.textContent = 'Modo oscuro';
}
/*Seccion 2 - Validacion del formulario */
const formContacto = document.getElementById('form-contacto')

if(formContacto){

    // Todos los campos del formulario (inputs y textarea)
    const campos = formContacto.querySelectorAll('input, textarea');

    // Mientras el usuario escribe o marca algo, se borra el error de ese campo
    campos.forEach((campo) => {
        campo.addEventListener('input', () => limpiarError(campo));
    });

    formContacto.addEventListener('submit',(event) =>{
        event.preventDefault();

        // Antes de validar otra vez, se borran los errores anteriores
        campos.forEach((campo) => limpiarError(campo));

        // Si había un mensaje de éxito anterior, se quita
        const exitoAnterior = document.querySelector('.exito-msg');
        if(exitoAnterior){
            exitoAnterior.remove();
        }
        console.log('formulario enviado')

        /*
        validaciones
        */
        //captura
        const nombres = document.getElementById('nombres').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const clave = document.getElementById('clave').value;
        const telefono = document.getElementById('telefono').value.trim();
        const asunto = document.querySelector('input[name="asunto"]:checked');
        const fecha_visita = document.getElementById('fecha_visita').value;
        const hora_visita = document.getElementById('hora_visita').value;
        const documento = document.getElementById('documento').value;
        const mensaje = document.getElementById('mensaje').value.trim();
        const terminos = document.getElementById('terminos').checked;

        //Guardar el elemento completo para mostrar el error
        const campoNombre = document.getElementById('nombres');
        const campoApellidos = document.getElementById('apellidos');
        const campoCorreo = document.getElementById('correo');
        const campoClave = document.getElementById('clave');
        const campoTelefono = document.getElementById('telefono');
        const campoFechaVisita = document.getElementById('fecha_visita');
        const campoHoraVisita = document.getElementById('hora_visita');
        const campoMensaje = document.getElementById('mensaje');
        const campoTermino = document.getElementById('terminos')

        //Declaracion del RegEx
        const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 

        //manejo de errores
        let existenErrores = false;
        if(nombres === ''){
            existenErrores = true;
            console.log("El nombre es obligatorio");
            //metodos
            mostrarError(campoNombre, 'El nombre es obligatorio');
        }

        if(apellidos === ''){
            existenErrores = true;
            console.log("El apellido es obligatorio");
            //metodos
            mostrarError(campoApellidos, 'El apellido es obligatorio');
        }

        if(correo === ''){
            existenErrores = true;
            console.log("El correo es obligatorio");
            //metodos
            mostrarError(campoCorreo, 'El correo es obligatorio');
        }else if(patron.test(correo) == false){
            existenErrores = true;
            console.log("El correo no es valido");
            mostrarError(campoCorreo, 'El correo no es valido');
        }
        if(clave === ''){
            existenErrores = true;
            console.log("La clave es obligatorio");
            //metodos
            mostrarError(campoClave, 'La clave es obligatoria');
        }

        if(telefono === ''){
            existenErrores = true;
            console.log("El telefono es obligatorio");
            //metodos
            mostrarError(campoTelefono, 'El numero de telefono es obligatorio');
        }

        if(asunto === null){
            existenErrores = true;
            console.log("El ausnto es obligatorio");
            //metodos
            mostrarError(document.querySelector('input[name="asunto"]'), 'Selecciona un asunto')
        }

        if(fecha_visita === ''){
            existenErrores = true;
            console.log("La fecha es obligatoria");
            //metodos
            mostrarError(campoFechaVisita, "La fecha de visita es obligatoria");
        }

        if(hora_visita === ''){
            existenErrores = true;
            console.log("La hora es obligatoria");
            //metodos
            mostrarError(campoHoraVisita, "La hora de visita es obligatoria");
        }

        if(mensaje === ''){
            existenErrores = true;
            console.log("El mensaje es obligatorio");
            //metodos
            mostrarError(campoMensaje, "El mensaje es obligatorio");
        }

        if(!terminos){
            existenErrores = true;
            console.log("Debe aceptar los terminos");
            //metodos
            mostrarError(campoTermino, "Debe aceptar los terminos");
        }
        if(!existenErrores){
            mostrarExito('¡Gracias! Tu solicitud fue enviada. Pronto te contactaremos.');
            formContacto.reset();
        }
    });
}
/*
Metodos
*/
//Resivir el campo html
function mostrarError(campo, mensaje){

    //guardar el contenedor del campo del formulario
    const formGrupo = campo.closest('.form-grupo') || campo.parentElement;

    //verificar que exista error
    let error = formGrupo.querySelector('.error-msg')

    if(!error){
        error = document.createElement('span');
        error.classList.add('error-msg'); //agregar clase a la etiqueta
        formGrupo.appendChild(error)// al contendor del grupo llamamos al metodo apendChild para agregar el elemento error al contendor
    }

    error.textContent = mensaje;
    campo.classList.add('input-error');
}

//Eliminar mensaje de error y la clase de error
function limpiarError(campo){
    const formGrupo = campo.closest('.form-grupo') || campo.parentElement;
    const error = formGrupo.querySelector('.error-msg');
    if(error){
        error.remove();
    }
    campo.classList.remove('input-error');
}

//crear mensaje de exitos
function mostrarExito(mensaje){
    let exito = document.querySelector('.exito-msg');
    if(!exito){
        exito = document.createElement('p')
        exito.classList.add('exito-msg');
        formContacto.appendChild(exito);
    }
    exito.textContent = mensaje;
}
=======
>>>>>>> 999d985263721c7c78b9b1805b02b7d43f271133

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
