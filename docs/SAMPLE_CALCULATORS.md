# Sample Calculator Pages - Complete Examples

## Example 1: EMI Calculator (High Priority)

### File: `calculators/emi-calculator.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Free EMI Calculator - Calculate your loan EMI, total interest, and repayment schedule. Easy-to-use loan calculator for home loans, car loans, and personal loans.">
    <meta name="keywords" content="EMI calculator, loan calculator, home loan EMI, car loan calculator, personal loan EMI">
    <title>EMI Calculator - Calculate Loan EMI & Interest | Calculator Hub</title>
    
    <link rel="stylesheet" href="../assets/css/main.css">
    <link rel="stylesheet" href="../assets/css/calculator.css">
    <link rel="stylesheet" href="../assets/css/dark-mode.css">
    <link rel="stylesheet" href="../assets/css/responsive.css">
</head>
<body>
    <header class="header">
        <div class="container">
            <div class="header__content">
                <div class="logo">
                    <a href="../index.html"><h1>Calculator Hub</h1></a>
                </div>
                <nav class="nav">
                    <ul class="nav__list">
                        <li><a href="../index.html">Home</a></li>
                        <li><a href="../index.html#calculators">Calculators</a></li>
                    </ul>
                </nav>
                <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
                    <span class="theme-toggle__icon">🌙</span>
                </button>
            </div>
        </div>
    </header>

    <main class="calculator-page">
        <div class="container">
            <div class="breadcrumb">
                <a href="../index.html">Home</a> / <a href="../index.html#calculators">Calculators</a> / EMI Calculator
            </div>

            <h1 class="page-title">EMI Calculator</h1>
            <p class="page-subtitle">Calculate your monthly loan EMI, total interest payable, and repayment schedule</p>

            <div class="calculator-layout">
                <!-- Calculator Tool -->
                <div class="calculator-tool">
                    <div class="calculator-card">
                        <form id="emiForm" class="calculator-form">
                            <div class="form-group">
                                <label for="loanAmount">Loan Amount (₹)</label>
                                <input type="number" id="loanAmount" placeholder="e.g., 1000000" min="1000" step="1000" required>
                            </div>

                            <div class="form-group">
                                <label for="interestRate">Annual Interest Rate (%)</label>
                                <input type="number" id="interestRate" placeholder="e.g., 8.5" min="0.1" max="50" step="0.1" required>
                            </div>

                            <div class="form-group">
                                <label for="loanTenure">Loan Tenure (Years)</label>
                                <input type="number" id="loanTenure" placeholder="e.g., 20" min="1" max="30" step="1" required>
                            </div>

                            <div class="button-group">
                                <button type="submit" class="btn btn-primary">Calculate EMI</button>
                                <button type="reset" class="btn btn-secondary">Clear</button>
                            </div>
                        </form>

                        <!-- Results -->
                        <div id="results" class="results" style="display: none;">
                            <h3>Your EMI Details</h3>
                            
                            <div class="result-item highlight">
                                <span class="result-label">Monthly EMI:</span>
                                <span class="result-value" id="monthlyEMI">₹0</span>
                            </div>

                            <div class="result-item">
                                <span class="result-label">Principal Amount:</span>
                                <span class="result-value" id="principalAmount">₹0</span>
                            </div>

                            <div class="result-item">
                                <span class="result-label">Total Interest:</span>
                                <span class="result-value" id="totalInterest">₹0</span>
                            </div>

                            <div class="result-item">
                                <span class="result-label">Total Amount Payable:</span>
                                <span class="result-value" id="totalAmount">₹0</span>
                            </div>

                            <div class="result-actions">
                                <button class="btn btn-small" onclick="copyResult()">Copy Result</button>
                                <button class="btn btn-small" onclick="shareResult()">Share</button>
                            </div>

                            <!-- Chart Placeholder -->
                            <div class="chart-container">
                                <canvas id="emiChart"></canvas>
                            </div>
                        </div>
                    </div>

                    <!-- History Panel -->
                    <div class="history-panel" id="historyPanel" style="display: none;">
                        <h3>Recent Calculations</h3>
                        <div id="historyList"></div>
                        <button class="btn btn-small" onclick="clearHistory()">Clear History</button>
                    </div>
                </div>

                <!-- Educational Content -->
                <aside class="calculator-info">
                    <div class="info-card">
                        <h2>What is EMI?</h2>
                        <p>EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs are used to pay off both interest and principal each month so that over a specified number of years, the loan is paid off in full.</p>
                    </div>

                    <div class="info-card">
                        <h2>EMI Formula</h2>
                        <div class="formula">
                            <p><strong>EMI = [P × R × (1+R)^N] / [(1+R)^N-1]</strong></p>
                            <p>Where:</p>
                            <ul>
                                <li>P = Principal loan amount</li>
                                <li>R = Monthly interest rate (Annual rate / 12 / 100)</li>
                                <li>N = Loan tenure in months</li>
                            </ul>
                        </div>
                    </div>

                    <div class="info-card">
                        <h2>How to Calculate EMI?</h2>
                        <ol>
                            <li>Enter the loan amount you want to borrow</li>
                            <li>Input the annual interest rate offered by the lender</li>
                            <li>Specify the loan tenure in years</li>
                            <li>Click "Calculate EMI" to see your monthly payment</li>
                        </ol>
                    </div>

                    <div class="info-card">
                        <h2>Example Calculation</h2>
                        <p><strong>Loan Details:</strong></p>
                        <ul>
                            <li>Loan Amount: ₹10,00,000</li>
                            <li>Interest Rate: 8.5% per annum</li>
                            <li>Tenure: 20 years (240 months)</li>
                        </ul>
                        <p><strong>Result:</strong></p>
                        <ul>
                            <li>Monthly EMI: ₹8,678</li>
                            <li>Total Interest: ₹10,82,720</li>
                            <li>Total Amount: ₹20,82,720</li>
                        </ul>
                    </div>

                    <div class="info-card">
                        <h2>Factors Affecting EMI</h2>
                        <ul>
                            <li><strong>Loan Amount:</strong> Higher loan amount = Higher EMI</li>
                            <li><strong>Interest Rate:</strong> Higher rate = Higher EMI</li>
                            <li><strong>Loan Tenure:</strong> Longer tenure = Lower EMI but more interest</li>
                        </ul>
                    </div>

                    <div class="info-card">
                        <h2>Tips to Reduce EMI</h2>
                        <ul>
                            <li>Make a larger down payment to reduce principal</li>
                            <li>Choose a longer tenure for lower monthly payments</li>
                            <li>Compare interest rates from different lenders</li>
                            <li>Consider making prepayments when possible</li>
                            <li>Maintain a good credit score for better rates</li>
                        </ul>
                    </div>

                    <div class="info-card">
                        <h2>Frequently Asked Questions</h2>
                        
                        <h3>What is a good EMI to income ratio?</h3>
                        <p>Ideally, your EMI should not exceed 40-50% of your monthly income. This ensures you have enough for other expenses and savings.</p>

                        <h3>Can I prepay my loan?</h3>
                        <p>Yes, most loans allow prepayment. Check with your lender about prepayment charges, if any.</p>

                        <h3>Does EMI include insurance?</h3>
                        <p>No, EMI typically includes only principal and interest. Insurance premiums are usually separate.</p>

                        <h3>What happens if I miss an EMI payment?</h3>
                        <p>Missing EMI payments can result in penalties, affect your credit score, and may lead to loan default.</p>
                    </div>
                </aside>
            </div>

            <!-- Related Calculators -->
            <section class="related-calculators">
                <h2>Related Calculators</h2>
                <div class="calculator-grid">
                    <a href="interest-calculator.html" class="calculator-card">
                        <div class="calculator-card__icon">💵</div>
                        <h3>Interest Calculator</h3>
                        <p>Calculate simple and compound interest</p>
                    </a>
                    <a href="tax-calculator.html" class="calculator-card">
                        <div class="calculator-card__icon">📊</div>
                        <h3>Tax Calculator</h3>
                        <p>Calculate income tax</p>
                    </a>
                    <a href="profit-margin-calculator.html" class="calculator-card">
                        <div class="calculator-card__icon">📈</div>
                        <h3>Profit Margin</h3>
                        <p>Calculate profit margins</p>
                    </a>
                </div>
            </section>
        </div>
    </main>

    <footer class="footer">
        <div class="container">
            <div class="footer__content">
                <div class="footer__section">
                    <h4>Calculator Hub</h4>
                    <p>Your one-stop solution for all calculations</p>
                </div>
                <div class="footer__section">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="../about.html">About Us</a></li>
                        <li><a href="../contact.html">Contact</a></li>
                        <li><a href="../privacy-policy.html">Privacy Policy</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer__bottom">
                <p>&copy; 2026 Calculator Hub. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="../assets/js/main.js"></script>
    <script src="../assets/js/theme.js"></script>
    <script src="../assets/js/history.js"></script>
    <script src="../assets/js/calculators/emi.js"></script>
</body>
</html>
```

---

## EMI Calculator JavaScript

### File: `assets/js/calculators/emi.js`

```javascript
// EMI Calculator Logic

const history = new CalculationHistory();

document.getElementById('emiForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateEMI();
});

document.getElementById('emiForm').addEventListener('reset', function() {
    document.getElementById('results').style.display = 'none';
});

function calculateEMI() {
    // Get input values
    const principal = parseFloat(document.getElementById('loanAmount').value);
    const annualRate = parseFloat(document.getElementById('interestRate').value);
    const years = parseFloat(document.getElementById('loanTenure').value);

    // Validate inputs
    if (!validateNumber(principal) || !validateNumber(annualRate) || !validateNumber(years)) {
        alert('Please enter valid numbers');
        return;
    }

    if (principal <= 0 || annualRate <= 0 || years <= 0) {
        alert('Please enter positive values');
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
    document.getElementById('monthlyEMI').textContent = '₹' + formatNumber(emi, 0);
    document.getElementById('principalAmount').textContent = '₹' + formatNumber(principal, 0);
    document.getElementById('totalInterest').textContent = '₹' + formatNumber(totalInterest, 0);
    document.getElementById('totalAmount').textContent = '₹' + formatNumber(totalAmount, 0);

    document.getElementById('results').style.display = 'block';

    // Save to history
    history.add({
        type: 'EMI',
        principal: principal,
        rate: annualRate,
        tenure: years,
        emi: emi,
        totalInterest: totalInterest,
        totalAmount: totalAmount
    });

    // Update history display
    updateHistoryDisplay();

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function copyResult() {
    const principal = document.getElementById('principalAmount').textContent;
    const emi = document.getElementById('monthlyEMI').textContent;
    const interest = document.getElementById('totalInterest').textContent;
    const total = document.getElementById('totalAmount').textContent;

    const text = `EMI Calculation Result:\n` +
                 `Principal: ${principal}\n` +
                 `Monthly EMI: ${emi}\n` +
                 `Total Interest: ${interest}\n` +
                 `Total Amount: ${total}`;

    copyToClipboard(text);
}

function shareResult() {
    const emi = document.getElementById('monthlyEMI').textContent;
    shareResult('EMI Calculator', `My monthly EMI is ${emi}. Calculate yours at Calculator Hub!`);
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    const calculations = history.getAll();

    if (calculations.length === 0) {
        document.getElementById('historyPanel').style.display = 'none';
        return;
    }

    document.getElementById('historyPanel').style.display = 'block';

    historyList.innerHTML = calculations.slice(0, 5).map((calc, index) => `
        <div class="history-item">
            <div class="history-item__details">
                <strong>₹${formatNumber(calc.principal, 0)}</strong> @ ${calc.rate}% for ${calc.tenure} years
            </div>
            <div class="history-item__result">
                EMI: ₹${formatNumber(calc.emi, 0)}
            </div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm('Are you sure you want to clear calculation history?')) {
        history.clear();
        updateHistoryDisplay();
    }
}

// Load history on page load
document.addEventListener('DOMContentLoaded', function() {
    updateHistoryDisplay();
});
```

---

## Example 2: BMI Calculator

### File: `assets/js/calculators/bmi.js`

```javascript
// BMI Calculator Logic

const history = new CalculationHistory();

document.getElementById('bmiForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateBMI();
});

function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const unit = document.getElementById('unit').value;

    if (!validateNumber(weight) || !validateNumber(height)) {
        alert('Please enter valid numbers');
        return;
    }

    let bmi;
    if (unit === 'metric') {
        // height in cm, weight in kg
        const heightInMeters = height / 100;
        bmi = weight / (heightInMeters * heightInMeters);
    } else {
        // height in inches, weight in lbs
        bmi = (weight / (height * height)) * 703;
    }

    // Determine category
    let category, color, advice;
    if (bmi < 18.5) {
        category = 'Underweight';
        color = '#3b82f6';
        advice = 'You may need to gain weight. Consult a healthcare provider.';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = '#10b981';
        advice = 'You have a healthy weight. Keep it up!';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = '#f59e0b';
        advice = 'You may need to lose some weight. Consider diet and exercise.';
    } else {
        category = 'Obese';
        color = '#ef4444';
        advice = 'You should consult a healthcare provider for weight management.';
    }

    // Display results
    document.getElementById('bmiValue').textContent = bmi.toFixed(1);
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiCategory').style.color = color;
    document.getElementById('bmiAdvice').textContent = advice;

    document.getElementById('results').style.display = 'block';

    // Save to history
    history.add({
        type: 'BMI',
        weight: weight,
        height: height,
        unit: unit,
        bmi: bmi,
        category: category
    });

    updateHistoryDisplay();
}

function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    const calculations = history.getAll();

    if (calculations.length === 0) {
        document.getElementById('historyPanel').style.display = 'none';
        return;
    }

    document.getElementById('historyPanel').style.display = 'block';

    historyList.innerHTML = calculations.slice(0, 5).map(calc => `
        <div class="history-item">
            <div class="history-item__details">
                ${calc.weight}${calc.unit === 'metric' ? 'kg' : 'lbs'}, 
                ${calc.height}${calc.unit === 'metric' ? 'cm' : 'in'}
            </div>
            <div class="history-item__result">
                BMI: ${calc.bmi.toFixed(1)} (${calc.category})
            </div>
        </div>
    `).join('');
}

function clearHistory() {
    if (confirm('Clear calculation history?')) {
        history.clear();
        updateHistoryDisplay();
    }
}

document.addEventListener('DOMContentLoaded', updateHistoryDisplay);
```

---

## Example 3: Percentage Calculator

### File: `assets/js/calculators/percentage.js`

```javascript
// Percentage Calculator Logic

// Calculate X% of Y
document.getElementById('percentOfForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const percent = parseFloat(document.getElementById('percent1').value);
    const number = parseFloat(document.getElementById('number1').value);
    
    if (!validateNumber(percent) || !validateNumber(number)) {
        alert('Please enter valid numbers');
        return;
    }
    
    const result = (percent / 100) * number;
    document.getElementById('result1').textContent = formatNumber(result, 2);
    document.getElementById('result1Container').style.display = 'block';
});

// Calculate X is what % of Y
document.getElementById('whatPercentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const number1 = parseFloat(document.getElementById('number2').value);
    const number2 = parseFloat(document.getElementById('number3').value);
    
    if (!validateNumber(number1) || !validateNumber(number2)) {
        alert('Please enter valid numbers');
        return;
    }
    
    if (number2 === 0) {
        alert('Cannot divide by zero');
        return;
    }
    
    const result = (number1 / number2) * 100;
    document.getElementById('result2').textContent = formatNumber(result, 2) + '%';
    document.getElementById('result2Container').style.display = 'block';
});

// Calculate percentage increase/decrease
document.getElementById('percentChangeForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const oldValue = parseFloat(document.getElementById('oldValue').value);
    const newValue = parseFloat(document.getElementById('newValue').value);
    
    if (!validateNumber(oldValue) || !validateNumber(newValue)) {
        alert('Please enter valid numbers');
        return;
    }
    
    if (oldValue === 0) {
        alert('Old value cannot be zero');
        return;
    }
    
    const change = ((newValue - oldValue) / oldValue) * 100;
    const changeType = change >= 0 ? 'increase' : 'decrease';
    
    document.getElementById('result3').textContent = 
        `${Math.abs(change).toFixed(2)}% ${changeType}`;
    document.getElementById('result3Container').style.display = 'block';
});
```

---

## Additional Calculator Styles

### File: `assets/css/calculator.css`

```css
/* Calculator Page Styles */

.calculator-page {
    padding: 2rem 0;
    min-height: calc(100vh - 200px);
}

.breadcrumb {
    margin-bottom: 1rem;
    color: #6b7280;
    font-size: 0.9rem;
}

.breadcrumb a {
    color: var(--primary-color);
    text-decoration: none;
}

.page-title {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
    color: var(--text-color);
}

.page-subtitle {
    font-size: 1.1rem;
    color: #6b7280;
    margin-bottom: 2rem;
}

.calculator-layout {
    display: grid;
    grid-template-columns: 1fr 400px;
    gap: 2rem;
    margin-bottom: 3rem;
}

.calculator-tool {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.calculator-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    margin-bottom: 0.5rem;
    font-weight: 600;
    color: var(--text-color);
}

.form-group input,
.form-group select {
    padding: 0.75rem;
    border: 2px solid var(--border-color);
    border-radius: 8px;
    font-size: 1rem;
    transition: var(--transition);
    background: var(--bg-color);
    color: var(--text-color);
}

.form-group input:focus,
.form-group select:focus {
    outline: none;
    border-color: var(--primary-color);
}

.button-group {
    display: flex;
    gap: 1rem;
}

.btn-primary {
    background: var(--primary-color);
    flex: 1;
}

.btn-secondary {
    background: #6b7280;
    flex: 1;
}

.btn-small {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
}

.results {
    margin-top: 2rem;
    padding: 1.5rem;
    background: var(--card-bg);
    border-radius: 12px;
    border: 2px solid var(--primary-color);
}

.results h3 {
    margin-bottom: 1rem;
    color: var(--primary-color);
}

.result-item {
    display: flex;
    justify-content: space-between;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--border-color);
}

.result-item:last-child {
    border-bottom: none;
}

.result-item.highlight {
    background: var(--primary-color);
    color: white;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
    border: none;
}

.result-label {
    font-weight: 500;
}

.result-value {
    font-weight: 700;
    font-size: 1.1rem;
}

.result-actions {
    display: flex;
    gap: 0.5rem;
    margin-top: 1rem;
}

.calculator-info {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.info-card {
    background: var(--card-bg);
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: var(--shadow);
}

.info-card h2 {
    font-size: 1.3rem;
    margin-bottom: 1rem;
    color: var(--primary-color);
}

.info-card h3 {
    font-size: 1.1rem;
    margin-top: 1rem;
    margin-bottom: 0.5rem;
    color: var(--text-color);
}

.info-card ul,
.info-card ol {
    margin-left: 1.5rem;
    line-height: 1.8;
}

.info-card li {
    margin-bottom: 0.5rem;
}

.formula {
    background: #f3f4f6;
    padding: 1rem;
    border-radius: 8px;
    font-family: 'Courier New', monospace;
}

body.dark-mode .formula {
    background: #374151;
}

.history-panel {
    background: var(--card-bg);
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: var(--shadow);
}

.history-panel h3 {
    margin-bottom: 1rem;
    color: var(--primary-color);
}

.history-item {
    padding: 0.75rem;
    background: var(--bg-color);
    border-radius: 8px;
    margin-bottom: 0.5rem;
    border: 1px solid var(--border-color);
}

.history-item__details {
    font-size: 0.9rem;
    color: #6b7280;
}

.history-item__result {
    font-weight: 600;
    margin-top: 0.25rem;
}

.related-calculators {
    margin-top: 3rem;
}

.related-calculators h2 {
    text-align: center;
    margin-bottom: 2rem;
}

/* Responsive */
@media (max-width: 1024px) {
    .calculator-layout {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 768px) {
    .page-title {
        font-size: 2rem;
    }

    .button-group {
        flex-direction: column;
    }
}
```

---

This provides complete working examples for the most important calculators. The pattern can be replicated for all other calculators.