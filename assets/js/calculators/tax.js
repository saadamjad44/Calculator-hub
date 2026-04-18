// Tax Calculator Logic - Pakistan FBR Tax Slabs 2026

// Tax slabs for 2026 (Annual Income in Rs.)
const taxSlabs2026 = [
    { min: 0, max: 600000, rate: 0, fixedTax: 0 },
    { min: 600001, max: 1200000, rate: 5, fixedTax: 0 },
    { min: 1200001, max: 2400000, rate: 15, fixedTax: 30000 },
    { min: 2400001, max: 3600000, rate: 25, fixedTax: 210000 },
    { min: 3600001, max: 6000000, rate: 30, fixedTax: 510000 },
    { min: 6000001, max: Infinity, rate: 35, fixedTax: 1230000 }
];

// Tax slabs for 2025
const taxSlabs2025 = [
    { min: 0, max: 600000, rate: 0, fixedTax: 0 },
    { min: 600001, max: 1200000, rate: 5, fixedTax: 0 },
    { min: 1200001, max: 2400000, rate: 15, fixedTax: 30000 },
    { min: 2400001, max: 3600000, rate: 25, fixedTax: 210000 },
    { min: 3600001, max: 6000000, rate: 30, fixedTax: 510000 },
    { min: 6000001, max: Infinity, rate: 35, fixedTax: 1230000 }
];

document.getElementById('taxForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateTax();
});

function calculateTax() {
    const annualIncome = parseFloat(document.getElementById('annualIncome').value);
    const taxYear = document.getElementById('taxYear').value;

    // Validate input
    if (!validateNumber(annualIncome)) {
        showNotification('Please enter a valid income amount', 'error');
        return;
    }

    if (annualIncome < 0) {
        showNotification('Income cannot be negative', 'error');
        return;
    }

    // Select tax slabs based on year
    const taxSlabs = taxYear === '2026' ? taxSlabs2026 : taxSlabs2025;

    // Calculate tax
    let totalTax = 0;
    let remainingIncome = annualIncome;
    const breakdown = [];

    for (let i = 0; i < taxSlabs.length; i++) {
        const slab = taxSlabs[i];

        if (annualIncome > slab.min) {
            const taxableInSlab = Math.min(remainingIncome, slab.max - slab.min + 1);

            if (taxableInSlab > 0 && slab.rate > 0) {
                const taxInSlab = (taxableInSlab * slab.rate) / 100;
                totalTax += taxInSlab;

                breakdown.push({
                    range: `Rs. ${formatNumber(slab.min, 0)} - ${slab.max === Infinity ? 'Above' : formatNumber(slab.max, 0)}`,
                    amount: taxableInSlab,
                    rate: slab.rate,
                    tax: taxInSlab
                });
            } else if (slab.rate === 0) {
                breakdown.push({
                    range: `Rs. ${formatNumber(slab.min, 0)} - ${formatNumber(slab.max, 0)}`,
                    amount: taxableInSlab,
                    rate: 0,
                    tax: 0
                });
            }

            remainingIncome -= taxableInSlab;

            if (remainingIncome <= 0) break;
        }
    }

    // Calculate effective tax rate
    const effectiveTaxRate = (totalTax / annualIncome) * 100;

    // Calculate net income
    const netAnnualIncome = annualIncome - totalTax;
    const monthlyTax = totalTax / 12;
    const netMonthlyIncome = netAnnualIncome / 12;

    // Display results
    document.getElementById('totalTax').textContent = 'Rs. ' + formatNumber(totalTax, 0);
    document.getElementById('displayIncome').textContent = 'Rs. ' + formatNumber(annualIncome, 0);
    document.getElementById('taxableIncome').textContent = 'Rs. ' + formatNumber(annualIncome, 0);
    document.getElementById('taxRate').textContent = effectiveTaxRate.toFixed(2) + '%';
    document.getElementById('monthlyTax').textContent = 'Rs. ' + formatNumber(monthlyTax, 0);
    document.getElementById('netIncome').textContent = 'Rs. ' + formatNumber(netAnnualIncome, 0);
    document.getElementById('netMonthly').textContent = 'Rs. ' + formatNumber(netMonthlyIncome, 0);

    // Display breakdown
    const breakdownContainer = document.getElementById('slabBreakdown');
    breakdownContainer.innerHTML = '';

    breakdown.forEach(item => {
        const slabDiv = document.createElement('div');
        slabDiv.className = 'slab-item';
        slabDiv.innerHTML = `
            <span>${item.range} (${item.rate}%)</span>
            <span>Rs. ${formatNumber(item.tax, 0)}</span>
        `;
        breakdownContainer.appendChild(slabDiv);
    });

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('tax', {
        year: taxYear,
        annualIncome: annualIncome,
        totalTax: totalTax,
        effectiveRate: effectiveTaxRate,
        netIncome: netAnnualIncome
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
