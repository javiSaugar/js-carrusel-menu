//se llama asi con funciones que quieras llamar 
document.querySelector("#adelante").addEventListener("click", avanzar);
document.querySelector("#atras").addEventListener("click", retroceder);



let fotos = document.querySelectorAll(".fotos img");
console.log(fotos.length);
let posicion = 0;

let puntos = document.querySelectorAll(".puntos div i");
console.log(puntos.length);
//ponemos listener a los puntos
for (let i = 0; i < puntos.length; i++) {
    puntos[i].addEventListener("click", function() {

        limpiar(posicion);

        posicion = i;

        cambio(posicion);

    })
}


function limpiar(posicion) {
    fotos[posicion].classList.remove("activo");
    puntos[posicion].classList.replace("bi-record-fill", "bi-record");
}

function cambio(posicion) {
    fotos[posicion].classList.add("activo");
    puntos[posicion].classList.replace("bi-record", "bi-record-fill");
}

function retroceder() {
    console.log("RETROCEDO");
    limpiar(posicion);
    posicion--;
    if (posicion < 0) {
        posicion = 4;
    }
    cambio(posicion);
}



function avanzar() {
    console.log("AVANZO");
    limpiar(posicion);
    posicion++;
    if (posicion > 4) {
        posicion = 0;
    }
    cambio(posicion);
}