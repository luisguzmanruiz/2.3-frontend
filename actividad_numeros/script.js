
let historialNumeros = [];

const input = document.getElementById("numeroInput");
const resultado = document.getElementById("resultado");
const historial = document.getElementById("historial");
const contador = document.getElementById("contador");
const mayorTexto = document.getElementById("mayor");


function evaluarNumero(numero){

    if(numero < 0){
        resultado.textContent = "Número negativo";
        resultado.style.color = "red";
    }
    else if(numero >= 0 && numero <= 10){
        resultado.textContent = "Número pequeño";
        resultado.style.color = "blue";
    }
    else if(numero >= 11 && numero <= 50){
        resultado.textContent = "Número mediano";
        resultado.style.color = "orange";
    }
    else{
        resultado.textContent = "Número grande";
        resultado.style.color = "green";
    }

}


document.getElementById("evaluarBtn").addEventListener("click", function(){

    let valor = input.value.trim();

    // VALIDACIONES
    if(valor === ""){
        resultado.textContent = "Por favor ingresa un número";
        resultado.style.color = "black";
        return;
    }

    if(isNaN(valor)){
        resultado.textContent = "Entrada no válida";
        resultado.style.color = "black";
        return;
    }

    let numero = Number(valor);

    if(numero > 1000){
        resultado.textContent = "Número demasiado alto";
        resultado.style.color = "black";
        return;
    }

    // evaluar número
    evaluarNumero(numero);

    // guardar en historial
    historialNumeros.push(numero);

    actualizarHistorial();

});

// ACTUALIZAR HISTORIAL
function actualizarHistorial(){

    historial.innerHTML = "";

    historialNumeros.forEach(function(num){

        const li = document.createElement("li");
        li.textContent = num;

        historial.appendChild(li);

    });

    // contador
    contador.textContent = "Cantidad de números evaluados: " + historialNumeros.length;

    
    let mayor = Math.max(...historialNumeros);
    mayorTexto.textContent = "Número mayor ingresado: " + mayor;

}


document.getElementById("limpiarBtn").addEventListener("click", function(){

    input.value = "";
    resultado.textContent = "";
    historial.innerHTML = "";

    historialNumeros = [];

    contador.textContent = "";
    mayorTexto.textContent = "";

});