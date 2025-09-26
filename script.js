function calcularIMC() {
  let peso = parseFloat(document.getElementById("peso").value);
  let altura = parseFloat(document.getElementById("altura").value);

  if (peso > 0 && altura > 0) {
    let imc = (peso / (altura * altura)).toFixed(2);
    let clasificacion = "";

    if (imc < 18.5) {
      clasificacion = "Bajo peso";
    } else if (imc >= 18.5 && imc < 24.9) {
      clasificacion = "Normal";
    } else if (imc >= 25 && imc < 29.9) {
      clasificacion = "Sobrepeso";
    } else {
      clasificacion = "Obesidad";
    }

    document.getElementById("resultadoIMC").innerHTML = 
      "IMC: " + imc + " (" + clasificacion + ")";
  } else {
    document.getElementById("resultadoIMC").innerHTML = "Por favor, ingresa valores válidos.";
  }
}
