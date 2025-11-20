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
        const newButton = document.createElement("button");
        newButton.textContent = i;
        newButton.style.display = "flex";
        newButton.style.flex = "1 1 30%"
        numbers.appendChild(newButton);
    }

    operatorValues.forEach((value) => {
        const newButton = document.createElement("button");
        newButton.textContent = value;
        newButton.style.display = "flex"
        newButton.style.flex= "1 1 100%";
        operators.appendChild(newButton);
    })
})();