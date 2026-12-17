//Acciones y eventoss
document.querySelector("#primerPlato").addEventListener("change", () => {
    borrar(imagenesPrimer);
    poner(imagenesPrimer, document.querySelector("#primerPlato").selectedIndex);
});
document.querySelector("#btnPagos").addEventListener("click", cobro);

document.querySelector("#segundoPlato").addEventListener("change", () => {
    borrar(imagenesSegun);
    poner(imagenesSegun, document.querySelector("#segundoPlato").selectedIndex);
});

document.querySelector("#postre").addEventListener("change", () => {
    borrar(imagenesPost);
    poner(imagenesPost, document.querySelector("#postre").selectedIndex);
});

//ARRAY DE imagenes
let imagenesPrimer = document.querySelectorAll(".plato1 img");
let imagenesSegun = document.querySelectorAll(".plato2 img");
let imagenesPost = document.querySelectorAll(".plato3 img");


//Funcion de cobro
function cobro() {
    console.log("Entra a cobrar");
    let precioPrimer = parseFloat(document.querySelector("#primerPlato").value);
    let precioSegun = parseFloat(document.querySelector("#segundoPlato").value);
    let precioPostre = parseFloat(document.querySelector("#postre").value);

    if (comprobar()) {
        let pagos = precioPrimer + precioSegun + precioPostre;
        if (document.getElementById("descuento").checked) {
            pagos = pagos - (pagos * 0.10);
            parrafo(precioPrimer, precioSegun, precioPostre, pagos);

        } else {
            parrafo(precioPrimer, precioSegun, precioPostre, pagos);
        }

    } else {
        document.getElementById("resultado").innerText = "Seleccione todos los platos ";
    }
}

//funcion comprobar
function comprobar() {
    if (document.querySelector("#primerPlato").selectedIndex == 0 ||
        document.querySelector("#segundoPlato").selectedIndex == 0 ||
        document.querySelector("#postre").selectedIndex == 0) {
        return false;
    } else {
        return true;
    }
}
//quitar Clase
function borrar(array) {
    for (let i = 0; i < array.length; i++) {
        array[i].classList.remove("visible");
    }
}
//poner Clase
function poner(array, posicion) {
    array[posicion].classList.add("visible");
}
// Editar Texto parrafo
function parrafo(precioPrimer, precioSegun, precioPostre, pagos) {
    document.getElementById("resultado").innerText = "Precio del primer plato: " + precioPrimer + "\n" +
        "Precio del segundo plato: " + precioSegun + "\n" + "Precio del postre: " + precioPostre + "\n" +
        "---------------------\n" + "Total a pagar: " + pagos.toFixed(2);
}