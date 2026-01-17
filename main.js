let currentDisplay = "0";
let resultDisplay = document.getElementById("result");
let historyDisplay = document.getElementById("history");
let opmath='';
// Initialize display
resultDisplay.innerText = currentDisplay;

function mostrarNumero(numero) {
    if(currentDisplay === "0" || currentDisplay === "Error"){
        currentDisplay = numero.toString();
    } else {
        currentDisplay += numero.toString();
    }
    resultDisplay.innerText = currentDisplay;
}

function mostrarOperacion(operacion) {
  if(currentDisplay != "="){
   opmath += currentDisplay + operacion; 
   historyDisplay.innerText = opmath;
    currentDisplay="0";
    resultDisplay.innerText = "0";
  }
  else{
    calcular();
  }
}

function calcular() {
    try {
        let operacionCompleta = opmath + currentDisplay;
        const resultado = eval(operacionCompleta);
        currentDisplay = resultado.toString();
        resultDisplay.innerText = currentDisplay;
        historyDisplay.innerText = "";
        opmath = "";
    } catch (error) {
        resultDisplay.innerText = "Error";
        currentDisplay = "0";
        historyDisplay.innerText = "";
        opmath = "";
    }
}

function limpiar() {
    opmath = "";
    currentDisplay = "0";
    resultDisplay.innerText = currentDisplay;
    historyDisplay.innerText = "";
}

function borrarUltimo() {
    if (currentDisplay.length > 1) {
        currentDisplay = currentDisplay.slice(0, -1);
    } else {
        currentDisplay = "0";
    }
    resultDisplay.innerText = currentDisplay;
}

function operacionAvanzada(operacion){

    switch(operacion){
        case "sqrt":
            let resultado = Math.sqrt(currentDisplay);
            currentDisplay = resultado.toString();
            resultDisplay.innerText = currentDisplay;
            historyDisplay.innerText = "";
            opmath = "";
            break;
        case "fact":
            let resultadoFactorial = 1;
            for (let i = 1; i <= currentDisplay; i++) {
                resultadoFactorial *= i;
            }
            currentDisplay = resultadoFactorial.toString();
            resultDisplay.innerText = currentDisplay;
            historyDisplay.innerText = "";
            opmath = "";
            break;
        case "pi":
            currentDisplay = Math.PI.toString();
            resultDisplay.innerText = currentDisplay;
            historyDisplay.innerText = "";
            opmath = "";
            break;
        case "()":
            let resultadoParentesis = eval(currentDisplay);
            currentDisplay = resultadoParentesis.toString();
            resultDisplay.innerText = currentDisplay;
            historyDisplay.innerText = "";
            opmath = "";
            break;
        default:
            break;
    }
}

function Actualizar(){
    historyDisplay.innerText = opmath;
    resultDisplay.innerText = currentDisplay;
    
}


