const add = (a, b) => a + b;

const subtract = (a, b) => a -b;

const multiply = (a, b) => a * b;

const divide = (a, b) => {
    return (b != 0 )? a / b : "Don't you try it!"
};

let firstNum = "";
let secondNum = "";
let operator = "";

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
    const display = document.querySelector(".display");

    function updateText() {
        display.textContent = `${firstNum} ${operator} ${secondNum}`;

        if (firstNum === "Don't you try it!") {
            firstNum = "";
        }
    }

    switch(true) {
        case(value === "Backspace"):
            switch (true) {
                case (secondNum != ""):
                    secondNum = secondNum.slice(0, -1);
                    break;
                case (operator != ""):
                    operator = "";
                    break;
                case(firstNum != ""):
                    firstNum = firstNum.slice(0, -1);
                    break;
            }
            break;
        case (value === "Clear"):
            secondNum = firstNum = operator = "";
            break;
        case (value === "=" && secondNum != ""):
            operate();
            firstNum = "";
            break;
        case (operatorValues.includes(value) && firstNum != "" && secondNum === ""):
            operator = value;
            break;
        case (operatorValues.includes(value) && firstNum != "" && secondNum != ""):
            operate()
            operator = value;
            break;
        case (operator != "" && !(operatorValues.includes(value))):
            if (!(secondNum.split("").includes(".")) || (value != ".")) {
                secondNum += value;
            }
            break;
        case (operator === "" && !(operatorValues.includes(value))):
            if (!(firstNum.split("").includes(".")) || (value != ".")) {
                firstNum += value;
            }
            break;
    }
    if (value != "=") {
        updateText();
    }
}