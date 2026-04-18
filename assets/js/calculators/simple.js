// Simple Calculator Logic

let currentExpression = '';
let currentResult = '0';

const expressionDisplay = document.getElementById('expression');
const resultDisplay = document.getElementById('result');

// Button click handler
document.querySelectorAll('.calc-btn').forEach(button => {
    button.addEventListener('click', function() {
        const value = this.dataset.value;
        const action = this.dataset.action;

        if (action === 'clear') {
            clearCalculator();
        } else if (action === 'backspace') {
            backspace();
        } else if (action === 'equals') {
            calculate();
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
    } else if (e.key === '%') {
        appendValue('%');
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
    // Prevent multiple operators in a row
    const lastChar = currentExpression.slice(-1);
    const operators = ['+', '-', '*', '/', '%'];

    if (operators.includes(value) && operators.includes(lastChar)) {
        currentExpression = currentExpression.slice(0, -1) + value;
    } else {
        currentExpression += value;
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
        // Handle percentage
        let expression = currentExpression;

        // Replace × and ÷ with * and /
        expression = expression.replace(/×/g, '*').replace(/÷/g, '/');

        // Handle percentage (e.g., 100*10% becomes 100*0.1)
        expression = expression.replace(/(\d+\.?\d*)%/g, '($1/100)');

        // Evaluate the expression
        const result = eval(expression);

        // Format result
        currentResult = formatResult(result);

        // Save to history
        saveCalculation('simple', {
            expression: currentExpression,
            result: currentResult
        });

        // Update expression to result for continued calculation
        currentExpression = currentResult;

    } catch (error) {
        currentResult = 'Error';
    }

    updateDisplay();
}

function formatResult(num) {
    // Round to 10 decimal places to avoid floating point errors
    const rounded = Math.round(num * 10000000000) / 10000000000;

    // Format with commas for large numbers
    if (Math.abs(rounded) >= 1000) {
        return rounded.toLocaleString('en-US', { maximumFractionDigits: 10 });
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
