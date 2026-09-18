console.log("Entry---");

function addition() {
    console.log("Addition Entry----");

    var number1 = document.getElementById("number1").value;
    var number2 = document.getElementById("number2").value;

    var result = Number(number1) + Number(number2);

    document.getElementById("sum").textContent = result;
}

function subraction() {
    console.log("Subtraction Entry----");

    var number1 = document.getElementById("number1").value;
    var number2 = document.getElementById("number2").value;

    var result = Number(number1) - Number(number2);

    document.getElementById("sum").textContent = result;
}

function multiplication() {
    console.log("Multiplication Entry----");

    var number1 = document.getElementById("number1").value;
    var number2 = document.getElementById("number2").value;

    var result = Number(number1) * Number(number2);

    document.getElementById("sum").textContent = result;
}

function division() {
    console.log("Division Entry----");

    var number1 = document.getElementById("number1").value;
    var number2 = document.getElementById("number2").value;

    var result = Number(number1) / Number(number2);

    document.getElementById("sum").textContent = result;
}