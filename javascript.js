const add = (a, b) => a + b;

const subtract = (a, b) => a -b;

const multiply = (a, b) => a * b;

const divide = (a, b) => {
    return (b != 0 )? a / b : "Don't you try it!"
};

let firstNum = "";
let secondNum = "";
let operator = "";

document.addEventListener("keydown", function(event) {
    updateDisplay(event.key);
});

function operate() {
    let a = Number(firstNum);
    let b = Number(secondNum)
    let output;
    switch(operator) {
        case "+":
            output = add(a, b);
            break;
        case "-":
            output = subtract(a, b);
            break;
        case "*":
            output = multiply(a, b);
            break;
        case "/":
            output = divide(a, b);
            break;
    }
    
    const display = document.querySelector(".display");
    secondNum = operator = "";
    firstNum = display.textContent = output;
}

(function () {
    const numbers = document.querySelector(".numbers");
    const operators = document.querySelector(".operators");
    const operatorValues = ["=", "+", "-",  "/", "*", ".", "Backspace", "Clear",]
    

    for (let i = 0; i <= 9; i++) {
        const newButton = document.createElement("button");
        newButton.textContent = i;
        newButton.style.display = "flex";
        newButton.style.flex = "1 1 30%"
        newButton.addEventListener("click", () => {
            updateDisplay(`${i}`);
        })
        numbers.appendChild(newButton);
    }

    operatorValues.forEach((value) => {
        const newButton = document.createElement("button");
        newButton.textContent = value;
        newButton.style.display = "flex"
        newButton.style.flex= "1 1 100%";
        newButton.addEventListener("click", () => {
            updateDisplay(value);
        })
        operators.appendChild(newButton);
    })
})();

function updateDisplay(value) {
    const operatorValues = ["+", "-",  "/", "*", "="];
    const validNumbers = "0123456789+-/*=."
    const display = document.querySelector(".display");

    function updateText() {
        display.textContent = `${firstNum} ${operator} ${secondNum}`;

        if (firstNum === "Don't you try it!") {
            firstNum = "";
        }
    }

    if (validNumbers.includes(value) || (value === "Backspace")) {
        if (value === "Backspace") {
            console.log(value);
            if (secondNum != "") {
                    secondNum = secondNum.slice(0, -1);
                } else if (operator != "") {
                    operator = "";
                } else if (firstNum != "") {
                    firstNum = firstNum.slice(0, -1);
                }
        } else if (value === "Clear") {
            secondNum = firstNum = operator = "";
        } else if (value === "=" && secondNum != "") {
            operate();
            firstNum = "";
        } else if (operatorValues.includes(value) && firstNum != "" && secondNum === "") {
            operator = value;
        } else if (operatorValues.includes(value) && firstNum != "" && secondNum != "") {
            operate()
            operator = value;
        } else if (operator != "" && !(operatorValues.includes(value))) {
            if (!(secondNum.split("").includes(".")) || (value != ".")) {
                secondNum += value;
            }
        } else if (operator === "" && !(operatorValues.includes(value))) {
            if (!(firstNum.split("").includes(".")) || (value != ".")) {
                firstNum += value;
            }
        }
    }
    if (value != "=") {
        updateText();
    }
}