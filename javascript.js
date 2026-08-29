let firstNum = 3;
let secondNum = 11;
let operator = "/";

function operate(num1, operator, num2) {
    if (operator === "+") return num1 + num2;
    else if (operator === "-") return num1 - num2;
    else if (operator === "*") return num1 * num2;
    else if (operator === "/") return (num1 / num2).toFixed(2);
};

console.log(operate(firstNum, operator, secondNum));