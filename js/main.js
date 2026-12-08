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

formContacto.addEventListener('submit',(event) =>{
    event.preventDefault();
    console.log('formulario enviado')
})
/*Seccion 3 - Boton volver arriba */