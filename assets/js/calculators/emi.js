// EMI Calculator Logic

document.getElementById('emiForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateEMI();
});

function calculateEMI() {
    // Get input values
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const years = parseFloat(document.getElementById('loanTenure').value);

    // Validate inputs
    if (!validateNumber(principal) || !validateNumber(annualRate) || !validateNumber(years)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (principal <= 0 || annualRate <= 0 || years <= 0) {
        showNotification('Please enter positive values', 'error');
        return;
    }

    // Calculate EMI
    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
                (Math.pow(1 + monthlyRate, months) - 1);

    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;

    // Display results
    document.getElementById('monthlyEMI').textContent = 'Rs. ' + formatNumber(emi, 0);
    document.getElementById('principalAmount').textContent = 'Rs. ' + formatNumber(principal, 0);
    document.getElementById('totalInterest').textContent = 'Rs. ' + formatNumber(totalInterest, 0);
    document.getElementById('totalAmount').textContent = 'Rs. ' + formatNumber(totalAmount, 0);

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('emi', {
        principal: principal,
        rate: annualRate,
        tenure: years,
        emi: emi,
        totalInterest: totalInterest,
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