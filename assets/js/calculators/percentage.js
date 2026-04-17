// Percentage Calculator Logic

// Calculator 1: What is X% of Y?
document.getElementById('calc1Form').addEventListener('submit', function(e) {
    e.preventDefault();

    const percent = parseFloat(document.getElementById('percent1').value);
    const number = parseFloat(document.getElementById('number1').value);

    if (!validateNumber(percent) || !validateNumber(number)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    const result = (percent / 100) * number;

    const resultDiv = document.getElementById('result1');
    resultDiv.textContent = `Result: ${formatNumber(result, 2)}`;
    resultDiv.style.display = 'block';

    // Save to history
    saveCalculation('percentage', {
        type: 'X% of Y',
        percent: percent,
        number: number,
        result: result
    });
});

// Calculator 2: X is what % of Y?
document.getElementById('calc2Form').addEventListener('submit', function(e) {
    e.preventDefault();

    const number1 = parseFloat(document.getElementById('number2').value);
    const number2 = parseFloat(document.getElementById('number3').value);

    if (!validateNumber(number1) || !validateNumber(number2)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (number2 === 0) {
        showNotification('Cannot divide by zero', 'error');
        return;
    }

    const result = (number1 / number2) * 100;

    const resultDiv = document.getElementById('result2');
    resultDiv.textContent = `Result: ${formatNumber(result, 2)}%`;
    resultDiv.style.display = 'block';

    // Save to history
    saveCalculation('percentage', {
        type: 'X is what % of Y',
        x: number1,
        y: number2,
        result: result
    });
});

// Calculator 3: Percentage Increase/Decrease
document.getElementById('calc3Form').addEventListener('submit', function(e) {
    e.preventDefault();

    const oldValue = parseFloat(document.getElementById('oldValue').value);
    const newValue = parseFloat(document.getElementById('newValue').value);

    if (!validateNumber(oldValue) || !validateNumber(newValue)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (oldValue === 0) {
        showNotification('Old value cannot be zero', 'error');
        return;
    }

    const change = ((newValue - oldValue) / oldValue) * 100;
    const changeType = change >= 0 ? 'increase' : 'decrease';

    const resultDiv = document.getElementById('result3');
    resultDiv.textContent = `Result: ${Math.abs(change).toFixed(2)}% ${changeType}`;
    resultDiv.style.display = 'block';

    // Save to history
    saveCalculation('percentage', {
        type: 'Percentage Change',
        oldValue: oldValue,
        newValue: newValue,
        change: change,
        changeType: changeType
    });
});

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