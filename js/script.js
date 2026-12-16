//DECLARAMOS LOS ENLACES DEL MENU
const enlaces = document.querySelectorAll("nav a");
const secciones = Array.from(enlaces, enlace => document.querySelector(enlace.hash));

//Revisamos cual seccion llego a la parte superior de la pantalla
function cambiarSeccion() {
    let actual = 0;

    secciones.forEach((seccion, i) => {
        if (seccion.getBoundingClientRect().top <= window.innerHeight / 4) {
            actual = i;
        }
    });

    //Contacto es corto y no llega hasta arriba
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        actual = enlaces.length - 1;
    }

    //Marcamos solo el enlace que corresponde
    enlaces.forEach((enlace, i) => {
        if (i === actual) {
            enlace.setAttribute("aria-current", "location");
        } else {
            enlace.removeAttribute("aria-current");
        }
    });
}

window.addEventListener("scroll", cambiarSeccion);
window.addEventListener("resize", cambiarSeccion);
window.addEventListener("load", cambiarSeccion);
