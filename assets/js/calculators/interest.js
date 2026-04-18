// Interest Calculator Logic

document.getElementById('interestForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateInterest();
});

function calculateInterest() {
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const time = parseFloat(document.getElementById('time').value);
    const interestType = document.getElementById('interestType').value;
    const compoundFrequency = parseInt(document.getElementById('compoundFrequency').value);

    // Validate inputs
    if (!validateNumber(principal) || !validateNumber(rate) || !validateNumber(time)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (principal <= 0 || rate <= 0 || time <= 0) {
        showNotification('Please enter positive values', 'error');
        return;
    }

    let interest, totalAmount;

    if (interestType === 'simple') {
        // Simple Interest: SI = (P × R × T) / 100
        interest = (principal * rate * time) / 100;
        totalAmount = principal + interest;
    } else {
        // Compound Interest: A = P(1 + r/n)^(nt)
        const rateDecimal = rate / 100;
        totalAmount = principal * Math.pow(1 + (rateDecimal / compoundFrequency), compoundFrequency * time);
        interest = totalAmount - principal;
    }

    // Display results
    document.getElementById('interestEarned').textContent = 'Rs. ' + formatNumber(interest, 2);
    document.getElementById('resultPrincipal').textContent = 'Rs. ' + formatNumber(principal, 2);
    document.getElementById('resultRate').textContent = rate.toFixed(2) + '% per year';
    document.getElementById('resultTime').textContent = time.toFixed(1) + ' year' + (time !== 1 ? 's' : '');
    document.getElementById('totalInterest').textContent = 'Rs. ' + formatNumber(interest, 2);
    document.getElementById('totalAmount').textContent = 'Rs. ' + formatNumber(totalAmount, 2);

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('interest', {
        principal: principal,
        rate: rate,
        time: time,
        type: interestType,
        frequency: interestType === 'compound' ? compoundFrequency : null,
        interest: interest,
        totalAmount: totalAmount
    });

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
