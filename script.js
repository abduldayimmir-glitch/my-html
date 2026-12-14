let currentNumber = "0";
let firstNumber = null;
let operator = null;
let startNewNumber = false;

function updateDisplay() {
    document.getElementById("display").value = currentNumber;
}

function addNumber(number) {
    if (currentNumber === "Error" || startNewNumber) {
        currentNumber = number;
        startNewNumber = false;
    } else if (currentNumber === "0") {
        currentNumber = number;
    } else {
        currentNumber = currentNumber + number;
    }

    updateDisplay();
}

function addDecimal() {
    if (startNewNumber || currentNumber === "Error") {
        currentNumber = "0";
        startNewNumber = false;
    }

    if (!currentNumber.includes(".")) {
        currentNumber = currentNumber + ".";
    }

    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentNumber === "Error") {
        return;
    }

    if (operator !== null && !startNewNumber) {
        calculate();
    }

    firstNumber = Number(currentNumber);
    operator = selectedOperator;
    startNewNumber = true;
}

function calculate() {
    if (operator === null || firstNumber === null || currentNumber === "Error") {
        return;
    }

    let secondNumber = Number(currentNumber);
    let result;

    if (operator === "+") {
        result = firstNumber + secondNumber;
    } else if (operator === "-") {
        result = firstNumber - secondNumber;
    } else if (operator === "*") {
        result = firstNumber * secondNumber;
    } else if (operator === "/") {
        result = secondNumber === 0 ? "Error" : firstNumber / secondNumber;
    } else if (operator === "%") {
        result = secondNumber === 0 ? "Error" : firstNumber % secondNumber;
    }

    if (result === "Error" || !Number.isFinite(result)) {
        currentNumber = "Error";
    } else {
        currentNumber = String(Number(result.toFixed(8)));
    }

    firstNumber = null;
    operator = null;
    startNewNumber = true;
    updateDisplay();
}

function clearDisplay() {
    currentNumber = "0";
    firstNumber = null;
    operator = null;
    startNewNumber = false;
    updateDisplay();
}

function deleteNumber() {
    if (currentNumber === "Error" || startNewNumber) {
        currentNumber = "0";
        startNewNumber = false;
    } else if (currentNumber.length > 1) {
        currentNumber = currentNumber.slice(0, -1);
        if (currentNumber === "-") {
            currentNumber = "0";
        }
    } else {
        currentNumber = "0";
    }

    updateDisplay();
}
