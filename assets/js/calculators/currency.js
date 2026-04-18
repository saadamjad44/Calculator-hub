// Currency Converter Logic

// Exchange rates (base: PKR)
// These are approximate rates for demonstration
const exchangeRates = {
    PKR: 1,
    USD: 0.00357, // 1 PKR = 0.00357 USD (280 PKR = 1 USD)
    EUR: 0.00328, // 1 PKR = 0.00328 EUR (305 PKR = 1 EUR)
    GBP: 0.00282, // 1 PKR = 0.00282 GBP (355 PKR = 1 GBP)
    SAR: 0.01333, // 1 PKR = 0.01333 SAR (75 PKR = 1 SAR)
    AED: 0.01316, // 1 PKR = 0.01316 AED (76 PKR = 1 AED)
    INR: 0.30, // 1 PKR = 0.30 INR
    CNY: 0.026, // 1 PKR = 0.026 CNY
    JPY: 0.54 // 1 PKR = 0.54 JPY
};

// Currency symbols
const currencySymbols = {
    PKR: 'Rs.',
    USD: '$',
    EUR: '€',
    GBP: '£',
    SAR: 'SR',
    AED: 'AED',
    INR: '₹',
    CNY: '¥',
    JPY: '¥'
};

// Get elements
const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('fromCurrency');
const toCurrency = document.getElementById('toCurrency');
const swapBtn = document.getElementById('swapBtn');

// Convert currency
function convertCurrency() {
    const amount = parseFloat(amountInput.value) || 0;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    // Convert to PKR first, then to target currency
    const amountInPKR = amount / exchangeRates[from];
    const result = amountInPKR * exchangeRates[to];

    // Calculate exchange rate
    const rate = exchangeRates[to] / exchangeRates[from];

    // Display result
    const resultAmount = document.getElementById('resultAmount');
    const resultLabel = document.getElementById('resultLabel');
    const exchangeRateDisplay = document.getElementById('exchangeRate');

    resultAmount.textContent = `${formatNumber(result, 2)} ${to}`;
    resultLabel.textContent = `${formatNumber(amount, 2)} ${from} =`;
    exchangeRateDisplay.textContent = `1 ${from} = ${rate.toFixed(6)} ${to}`;

    // Save to history
    saveCalculation('currency', {
        amount: amount,
        from: from,
        to: to,
        result: result,
        rate: rate
    });
}

// Swap currencies
swapBtn.addEventListener('click', function() {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;
    convertCurrency();
});

// Set conversion
function setConversion(from, to) {
    fromCurrency.value = from;
    toCurrency.value = to;
    convertCurrency();
}

// Auto-convert on input change
amountInput.addEventListener('input', convertCurrency);
fromCurrency.addEventListener('change', convertCurrency);
toCurrency.addEventListener('change', convertCurrency);

// Initial conversion
convertCurrency();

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
