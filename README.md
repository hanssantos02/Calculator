# Calculator

A functional calculator built with vanilla JavaScript, HTML, and CSS — no frameworks or libraries.

## Live Demo

🔗 [View live demo](https://hanssantos02.github.io/Calculator/)

## Features

- **Basic operations** — addition, subtraction, multiplication, and division
- **Chained calculations** — supports sequences like `5 + 3 * 2` by evaluating the pending operation whenever a new operator is pressed
- **Decimal handling** — division results are rounded to 2 decimal places only when needed (whole numbers display cleanly, e.g. `4` instead of `4.00`)
- **Divide-by-zero protection** — displays a `Math Error` message instead of `Infinity` or `NaN`
- **Leading zero handling** — prevents malformed input like `007`
- **Visual operator feedback** — the active operator button is highlighted, and the highlight clears on a new operator, `=`, or `AC`
- **Clear (AC)** — resets the calculator to its initial state

## Built With

- HTML5
- CSS3 (Grid layout)
- JavaScript (vanilla — DOM manipulation, event delegation)

## How It Works

- A single `click` event listener is attached to the button container (event delegation), rather than individual listeners per button — this keeps the code concise and scales cleanly if buttons are added or removed.
- Calculator state (`firstNum`, `secondNum`, `operator`) is tracked in JavaScript variables rather than read directly from the DOM, keeping the display as a pure reflection of the underlying state.
- The `operate()` function handles the actual math and, for division, returns a cleanly rounded result using `parseFloat(value.toFixed(2))`, which rounds to 2 decimal places while stripping unnecessary trailing zeros.
- Digits are routed to `firstNum` or `secondNum` depending on whether an operator is currently active, allowing multi-digit entry on either side of the operation.

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/calculator.git
   ```
2. Open `index.html` in your browser — no build step or dependencies required.

## Known Limitations / Future Improvements

- Pressing `=` clears the result rather than allowing further chained operations directly off the answer (e.g. `5 + 3 = 8`, then `+ 2 =`)
- Keyboard input support
- Percentage (`%`) and backspace functionality
- Responsive layout for smaller screens

## Author

**Hans Christian P. Santos**
[GitHub](https://github.com/hanssantos02) · [LinkedIn](https://www.linkedin.com/in/hans-santos-342712335/)
