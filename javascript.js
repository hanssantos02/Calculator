let firstNum = '';
let secondNum = '';
let operator = "";

const container = document.querySelector(".container");
const display = document.querySelector(".display");

container.addEventListener("click", (e) => {
    const target = e.target;

    if (!target.matches('button')) return;

    if (target.classList.contains('nums')) {
        updateFirstNum(target.textContent);
    }
});

function operate(num1, operator, num2) {
    if (operator === "+") return num1 + num2;
    else if (operator === "-") return num1 - num2;
    else if (operator === "*") return num1 * num2;
    else if (operator === "/") return (num1 / num2).toFixed(2);
};

function updateFirstNum(num) {
    firstNum += num;
    display.textContent = firstNum;
};


console.log(operate(firstNum, operator, secondNum));