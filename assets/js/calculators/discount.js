// Discount Calculator Logic

// Calculator 1: Calculate Final Price from Discount %
document.getElementById('discountPriceForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const originalPrice = parseFloat(document.getElementById('originalPrice1').value);
    const discountPercent = parseFloat(document.getElementById('discountPercent1').value);

    if (!validateNumber(originalPrice) || !validateNumber(discountPercent)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (originalPrice <= 0 || discountPercent < 0 || discountPercent > 100) {
        showNotification('Please enter valid values', 'error');
        return;
    }

    const discountAmount = (originalPrice * discountPercent) / 100;
    const finalPrice = originalPrice - discountAmount;

    displayResults(originalPrice, discountPercent, discountAmount, finalPrice);
});

// Calculator 2: Calculate Discount % from Prices
document.getElementById('discountPercentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const originalPrice = parseFloat(document.getElementById('originalPrice2').value);
    const finalPrice = parseFloat(document.getElementById('finalPrice2').value);

    if (!validateNumber(originalPrice) || !validateNumber(finalPrice)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (originalPrice <= 0 || finalPrice < 0) {
        showNotification('Please enter valid values', 'error');
        return;
    }

    if (finalPrice > originalPrice) {
        showNotification('Final price cannot be greater than original price', 'error');
        return;
    }

    const discountAmount = originalPrice - finalPrice;
    const discountPercent = (discountAmount / originalPrice) * 100;

    displayResults(originalPrice, discountPercent, discountAmount, finalPrice);
});

// Calculator 3: Calculate Original Price from Final Price and Discount %
document.getElementById('originalPriceForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const finalPrice = parseFloat(document.getElementById('finalPrice3').value);
    const discountPercent = parseFloat(document.getElementById('discountPercent3').value);

    if (!validateNumber(finalPrice) || !validateNumber(discountPercent)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (finalPrice <= 0 || discountPercent < 0 || discountPercent >= 100) {
        showNotification('Please enter valid values', 'error');
        return;
    }

    const originalPrice = finalPrice / (1 - (discountPercent / 100));
    const discountAmount = originalPrice - finalPrice;

    displayResults(originalPrice, discountPercent, discountAmount, finalPrice);
});

function displayResults(originalPrice, discountPercent, discountAmount, finalPrice) {
    // Display results
    document.getElementById('savingsAmount').textContent = 'Rs. ' + formatNumber(discountAmount, 2);
    document.getElementById('resultOriginal').textContent = 'Rs. ' + formatNumber(originalPrice, 2);
    document.getElementById('resultDiscount').textContent = discountPercent.toFixed(2) + '%';
    document.getElementById('resultAmount').textContent = 'Rs. ' + formatNumber(discountAmount, 2);
    document.getElementById('resultFinal').textContent = 'Rs. ' + formatNumber(finalPrice, 2);

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('discount', {
        originalPrice: originalPrice,
        discountPercent: discountPercent,
        discountAmount: discountAmount,
        finalPrice: finalPrice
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
