let firstNum = '';
let secondNum = '';
let operator = "";
let activeOperatorBtn = null;

const container = document.querySelector(".container");
const display = document.querySelector(".display");

container.addEventListener("click", (e) => {
    const target = e.target;

    if (!target.matches('button')) return;

    if (target.classList.contains('nums')) {
        if (activeOperatorBtn) {
            updateSecondNum(target.textContent);
        }
        else {
            updateFirstNum(target.textContent);
        }    
    }
    if (target.classList.contains('operator')) {
        updateOperator(target.textContent);
        
        if (activeOperatorBtn) {
            activeOperatorBtn.classList.remove('active');
        }
        target.classList.add('active');
        activeOperatorBtn = target;
    }
});

function operate(num1, operator, num2) {
    if (operator === "+") return num1 + num2;
    else if (operator === "-") return num1 - num2;
    else if (operator === "*") return num1 * num2;
    else if (operator === "/") return (num1 / num2).toFixed(2);
};

function updateFirstNum(num) {
    if (firstNum === '' && num === '0') return;
    firstNum += num;
    display.textContent = firstNum;
};

function updateSecondNum(num) {
    if (secondNum === '' && num === '0') return;
    secondNum += num;
    display.textContent = secondNum;
}

function updateOperator(symbol) {
    operator = symbol;
};



console.log(operate(firstNum, operator, secondNum));