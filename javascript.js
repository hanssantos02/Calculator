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
    if (target.classList.contains('equal')) {
        handleEqual();
    }
    if (target.classList.contains('clear')) {
        handleClear();
    }
});

function operate(num1, operator, num2) {
    num1 = Number(num1);
    num2 = Number(num2);
    if (operator === "+") return num1 + num2;
    else if (operator === "-") return num1 - num2;
    else if (operator === "*") return num1 * num2;
    else if (operator === "/") {
        if (num2 === 0) return "Math Error";
        return parseFloat((num1 / num2).toFixed(2));
    }
};

function updateFirstNum(num) {
    if (firstNum === '' && num === '0') return;
    firstNum += num;
    display.textContent = firstNum;
};

function updateSecondNum(num) {
    if (activeOperatorBtn) {
        activeOperatorBtn.classList.remove('active');
    }
    if (secondNum === '0') return;
    secondNum += num;
    display.textContent = secondNum;
}

function updateOperator(symbol) {
    if (activeOperatorBtn && secondNum !== '') {
        const answer = operate(firstNum, operator, secondNum);
        firstNum = answer;
        secondNum = '';
        display.textContent = firstNum;
    }
    operator = symbol;
};

function handleEqual() {
    if (firstNum === '' || secondNum === '' || operator === '') return;
    const answer = operate(firstNum, operator, secondNum);
    display.textContent = answer;

    if (activeOperatorBtn) {
        activeOperatorBtn.classList.remove('active');
        activeOperatorBtn = null;
    }

    firstNum = '';
    secondNum = '';
    operator = '';

};

function handleClear() {
    display.textContent = '';
    if (activeOperatorBtn) {
        activeOperatorBtn.classList.remove('active');
        activeOperatorBtn = null;
    }

    firstNum = '';
    secondNum = '';
    operator = '';
};


console.log(operate(firstNum, operator, secondNum));