function calcularPromedio() {
    let nota1 = parseFloat(document.getElementById("nota1").value);
    let nota2 = parseFloat(document.getElementById("nota2").value);
    let nota3 = parseFloat(document.getElementById("nota3").value);
    let nota4 = parseFloat(document.getElementById("nota4").value);
    let nota5 = parseFloat(document.getElementById("nota5").value);

    if (
        isNaN(nota1) || isNaN(nota2) || isNaN(nota3) ||
        isNaN(nota4) || isNaN(nota5)
    ) {
        document.getElementById("resultado").innerHTML = "Ingrese las 5 notas.";
        return;
    }

    if (
        nota1 < 0 || nota1 > 20 ||
        nota2 < 0 || nota2 > 20 ||
        nota3 < 0 || nota3 > 20 ||
        nota4 < 0 || nota4 > 20 ||
        nota5 < 0 || nota5 > 20
    ) {
        document.getElementById("resultado").innerHTML = "Las notas deben estar entre 0 y 20.";
        return;
    }

    let promedio = (nota1 + nota2 + nota3 + nota4 + nota5) / 5;
    let estado = "";

    if (promedio >= 18 && promedio <= 20) {
        estado = "Excelente";
    } else if (promedio >= 14 && promedio < 18) {
        estado = "Bueno";
    } else if (promedio >= 11 && promedio < 14) {
        estado = "Regular";
    } else {
        estado = "Malo";
    }

    document.getElementById("resultado").innerHTML =
        "<strong>Promedio final:</strong> " + promedio.toFixed(2) + "<br>" +
        "<strong>Estado académico:</strong> " + estado;
}