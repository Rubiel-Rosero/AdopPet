/*Seccion 1 -Modo oscuro y Claro*/
const body = document.querySelector('body');
const btnCambiarTema = document.getElementById('btn-tema')

btnCambiarTema.addEventListener('click', cambiarTema);
function cambiarTema(){
    body.classList.toggle('modo-oscuro');
    const activo = body.classList.contains('modo-oscuro');
    if(activo){
        btnCambiarTema.textContent = 'Modo claro';
        localStorage.setItem('tema', 'oscuro');
    }else{
        btnCambiarTema.textContent = 'Modo oscuro';
        localStorage.setItem('tema', 'claro');
    }
}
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
    formContacto.addEventListener('submit',(event) =>{
        event.preventDefault();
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

        /*
        console.log("nombre: " + nombres);
        console.log("Apellidos: " + apellidos);
        console.log("correo: " + correo);
        console.log("clave: " + clave);
        console.log("telefono: " + telefono);
        console.log("asunto: " + asunto);
        console.log("Fecha visita: " + fecha_visita);
        console.log("Hora visita: " + hora_visita);
        console.log("documento: " + documento);
        console.log("mensaje: " + mensaje);
        console.log("terminos: " + terminos);
        */

        let existenErrores = false;
        console.log("nombre: " + nombres);
        if(nombres === ''){
            existenErrores = true;
            console.log("El nombre es obligatorio")
        }

        if(apellidos === ''){
            existenErrores = true;
            console.log("El apellido es obligatorio")
        }

        if(correo === ''){
            existenErrores = true;
            console.log("El correo es obligatorio")
        }

        if(clave === ''){
            existenErrores = true;
            console.log("La clave es obligatorio")
        }

        if(telefono === ''){
            existenErrores = true;
            console.log("El telefono es obligatorio")
        }

        if(asunto === null){
            existenErrores = true;
            console.log("El ausnto es obligatorio")
        }

        if(fecha_visita === ''){
            existenErrores = true;
            console.log("La fecha es obligatoria")
        }

        if(hora_visita === ''){
            existenErrores = true;
            console.log("La hora es obligatoria")
        }

        if(mensaje === ''){
            existenErrores = true;
            console.log("El mensaje es obligatorio")
        }

        if(!terminos){
            existenErrores = true;
            console.log("Debe aceptar los terminos")
        }

    });
}
/*Seccion 3 - Boton volver arriba */