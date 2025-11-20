const add = (a, b) => a + b;

const subtract = (a, b) => a -b;

const multiply = (a, b) => a * b;

const divide = (a, b) => a / b;

let firstNum;
let secondNum;
let operator;

function operate(firstNum, secondNum, operator) {
    switch(operator) {
        case "+":
            add(firstNum, secondNum);
        case "-":
            subtract(firstNum, secondNum);
        case "*":
            multiply(firstNum, secondNum);
        case "/":
            divide(firstNum, secondNum);
    }
}

(function () {
    const numbers = document.querySelector(".numbers");
    const operators = document.querySelector(".operators");
    const operatorValues = ["+", "-", "=", "/", "*",]
    for (let i = 0; i <= 9; i++) {

    }

    operatorValues.forEach((value) =>)
})();