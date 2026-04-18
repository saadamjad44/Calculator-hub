// Scientific Calculator Logic

let currentExpression = '';
let currentResult = '0';
let angleMode = 'deg'; // 'deg' or 'rad'

const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');

// Mode toggle
document.querySelectorAll('.mode-btn').forEach(button => {
    button.addEventListener('click', function() {
        document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        angleMode = this.dataset.mode;
    });
});

// Button click handler
document.querySelectorAll('.calc-btn').forEach(button => {
    button.addEventListener('click', function() {
        const value = this.dataset.value;
        const action = this.dataset.action;
        const func = this.dataset.function;

        if (action === 'clear') {
            clearCalculator();
        } else if (action === 'backspace') {
            backspace();
        } else if (action === 'equals') {
            calculate();
        } else if (func) {
            appendFunction(func);
        } else if (value) {
            appendValue(value);
        }
    });
});

// Keyboard support
document.addEventListener('keydown', function(e) {
    if (e.key >= '0' && e.key <= '9') {
        appendValue(e.key);
    } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
        appendValue(e.key);
    } else if (e.key === '.' || e.key === ',') {
        appendValue('.');
    } else if (e.key === '(' || e.key === ')') {
        appendValue(e.key);
    } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
        clearCalculator();
    } else if (e.key === 'Backspace') {
        e.preventDefault();
        backspace();
    }
});

function appendValue(value) {
    if (value === 'pi') {
        currentExpression += 'π';
    } else if (value === 'e') {
        currentExpression += 'e';
    } else {
        currentExpression += value;
    }
    updateDisplay();
}

function appendFunction(func) {
    const functions = {
        'sin': 'sin(',
        'cos': 'cos(',
        'tan': 'tan(',
        'asin': 'asin(',
        'acos': 'acos(',
        'atan': 'atan(',
        'log': 'log(',
        'ln': 'ln(',
        'sqrt': '√(',
        'pow': '^2',
        'exp': 'exp(',
        'fact': '!'
    };

    if (func === 'pow') {
        currentExpression += '^2';
    } else if (func === 'fact') {
        currentExpression += '!';
    } else {
        currentExpression += functions[func] || func + '(';
    }

    updateDisplay();
}

function clearCalculator() {
    currentExpression = '';
    currentResult = '0';
    updateDisplay();
}

function backspace() {
    currentExpression = currentExpression.slice(0, -1);
    if (currentExpression === '') {
        currentResult = '0';
    }
    updateDisplay();
}

function calculate() {
    if (currentExpression === '') return;

    try {
        let expression = currentExpression;

        // Replace symbols
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/');
        expression = expression.replace(/π/g, Math.PI.toString());
        expression = expression.replace(/e(?![x])/g, Math.E.toString());

        // Handle square (x^2)
        expression = expression.replace(/(\d+\.?\d*)\^2/g, 'Math.pow($1,2)');

        // Handle square root
        expression = expression.replace(/√\(([^)]+)\)/g, 'Math.sqrt($1)');

        // Handle factorial
        expression = expression.replace(/(\d+)!/g, (match, num) => {
            return factorial(parseInt(num)).toString();
        });

        // Handle trigonometric functions
        if (angleMode === 'deg') {
            expression = expression.replace(/sin\(([^)]+)\)/g, (match, angle) => {
                return `Math.sin((${angle})*Math.PI/180)`;
            });
            expression = expression.replace(/cos\(([^)]+)\)/g, (match, angle) => {
                return `Math.cos((${angle})*Math.PI/180)`;
            });
            expression = expression.replace(/tan\(([^)]+)\)/g, (match, angle) => {
                return `Math.tan((${angle})*Math.PI/180)`;
            });
            expression = expression.replace(/asin\(([^)]+)\)/g, (match, val) => {
                return `(Math.asin(${val})*180/Math.PI)`;
            });
            expression = expression.replace(/acos\(([^)]+)\)/g, (match, val) => {
                return `(Math.acos(${val})*180/Math.PI)`;
            });
            expression = expression.replace(/atan\(([^)]+)\)/g, (match, val) => {
                return `(Math.atan(${val})*180/Math.PI)`;
            });
        } else {
            expression = expression.replace(/sin\(/g, 'Math.sin(');
            expression = expression.replace(/cos\(/g, 'Math.cos(');
            expression = expression.replace(/tan\(/g, 'Math.tan(');
            expression = expression.replace(/asin\(/g, 'Math.asin(');
            expression = expression.replace(/acos\(/g, 'Math.acos(');
            expression = expression.replace(/atan\(/g, 'Math.atan(');
        }

        // Handle logarithms
        expression = expression.replace(/log\(/g, 'Math.log10(');
        expression = expression.replace(/ln\(/g, 'Math.log(');

        // Handle exponential
        expression = expression.replace(/exp\(/g, 'Math.exp(');

        // Evaluate the expression
        const result = eval(expression);

        // Format result
        currentResult = formatResult(result);

        // Save to history
        saveCalculation('scientific', {
            expression: currentExpression,
            result: currentResult,
            mode: angleMode
        });

        // Update expression to result for continued calculation
        currentExpression = currentResult;

    } catch (error) {
        currentResult = 'Error';
    }

    updateDisplay();
}

function factorial(n) {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

function formatResult(num) {
    if (isNaN(num)) return 'Error';
    if (!isFinite(num)) return 'Infinity';

    // Round to 10 decimal places
    const rounded = Math.round(num * 10000000000) / 10000000000;

    // Use scientific notation for very large or small numbers
    if (Math.abs(rounded) >= 1e10 || (Math.abs(rounded) < 1e-6 && rounded !== 0)) {
        return rounded.toExponential(6);
    }

    return rounded.toString();
}

function updateDisplay() {
    expressionDisplay.textContent = currentExpression || '';
    resultDisplay.textContent = currentResult;
}

// Save calculation to localStorage
function saveCalculation(calculatorType, data) {
    try {
        let history = JSON.parse(localStorage.getItem('calculation_history') || '[]');

        history.unshift({
            calculator: calculatorType,
            data: data,
            timestamp: new Date().toISOString()
        });

        // Keep last 20 calculations
        history = history.slice(0, 20);

        localStorage.setItem('calculation_history', JSON.stringify(history));
    } catch (error) {
        console.error('Error saving calculation:', error);
    }
}

// Initialize display
updateDisplay();
