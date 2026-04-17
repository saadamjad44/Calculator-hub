# Implementation Guide - Step by Step

## Getting Started

### Prerequisites
- Text editor (VS Code recommended)
- Basic knowledge of HTML, CSS, JavaScript
- Git installed (optional but recommended)
- Node.js (for Next.js phase)

---

## Phase 1: Initial Setup (Day 1)

### Step 1: Create Project Structure
```bash
mkdir website-builder
cd website-builder
mkdir -p assets/css assets/js/calculators assets/images/icons calculators
```

### Step 2: Create Base HTML Template
Create `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Free online calculators for finance, conversions, and daily use. Calculate interest, EMI, BMI, GPA and more.">
    <meta name="keywords" content="calculator, online calculator, finance calculator, converter">
    <title>Calculator Hub - Free Online Calculators & Converters</title>
    
    <!-- Open Graph -->
    <meta property="og:title" content="Calculator Hub - Free Online Calculators">
    <meta property="og:description" content="Comprehensive collection of calculators and converters">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://yourdomain.com">
    
    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="assets/images/favicon.ico">
    
    <!-- Stylesheets -->
    <link rel="stylesheet" href="assets/css/main.css">
    <link rel="stylesheet" href="assets/css/dark-mode.css">
    <link rel="stylesheet" href="assets/css/responsive.css">
</head>
<body>
    <!-- Header -->
    <header class="header">
        <div class="container">
            <div class="header__content">
                <div class="logo">
                    <h1>Calculator Hub</h1>
                </div>
                <nav class="nav">
                    <ul class="nav__list">
                        <li><a href="index.html">Home</a></li>
                        <li><a href="#calculators">Calculators</a></li>
                        <li><a href="#converters">Converters</a></li>
                        <li><a href="about.html">About</a></li>
                    </ul>
                </nav>
                <button class="theme-toggle" id="themeToggle" aria-label="Toggle dark mode">
                    <span class="theme-toggle__icon">🌙</span>
                </button>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container">
            <h2 class="hero__title">Free Online Calculators & Converters</h2>
            <p class="hero__subtitle">Fast, accurate, and easy-to-use tools for all your calculations</p>
            <div class="search-box">
                <input type="text" id="searchInput" placeholder="Search calculators..." class="search-box__input">
                <button class="search-box__button">Search</button>
            </div>
        </div>
    </section>

    <!-- Featured Calculators -->
    <section class="featured" id="calculators">
        <div class="container">
            <h2 class="section-title">Popular Calculators</h2>
            <div class="calculator-grid">
                <!-- Calculator Cards -->
                <a href="calculators/basic-calculator.html" class="calculator-card">
                    <div class="calculator-card__icon">🔢</div>
                    <h3 class="calculator-card__title">Basic Calculator</h3>
                    <p class="calculator-card__description">Simple arithmetic operations</p>
                </a>

                <a href="calculators/scientific-calculator.html" class="calculator-card">
                    <div class="calculator-card__icon">🔬</div>
                    <h3 class="calculator-card__title">Scientific Calculator</h3>
                    <p class="calculator-card__description">Advanced mathematical functions</p>
                </a>

                <a href="calculators/emi-calculator.html" class="calculator-card">
                    <div class="calculator-card__icon">💰</div>
                    <h3 class="calculator-card__title">EMI Calculator</h3>
                    <p class="calculator-card__description">Calculate loan EMI and interest</p>
                </a>

                <a href="calculators/bmi-calculator.html" class="calculator-card">
                    <div class="calculator-card__icon">⚖️</div>
                    <h3 class="calculator-card__title">BMI Calculator</h3>
                    <p class="calculator-card__description">Body Mass Index calculator</p>
                </a>

                <a href="calculators/currency-converter.html" class="calculator-card">
                    <div class="calculator-card__icon">💱</div>
                    <h3 class="calculator-card__title">Currency Converter</h3>
                    <p class="calculator-card__description">Convert between currencies</p>
                </a>

                <a href="calculators/percentage-calculator.html" class="calculator-card">
                    <div class="calculator-card__icon">%</div>
                    <h3 class="calculator-card__title">Percentage Calculator</h3>
                    <p class="calculator-card__description">Calculate percentages easily</p>
                </a>
            </div>
        </div>
    </section>

    <!-- Categories -->
    <section class="categories">
        <div class="container">
            <h2 class="section-title">Calculator Categories</h2>
            <div class="category-grid">
                <div class="category-card">
                    <h3>Finance Calculators</h3>
                    <ul>
                        <li><a href="calculators/interest-calculator.html">Interest Calculator</a></li>
                        <li><a href="calculators/emi-calculator.html">EMI Calculator</a></li>
                        <li><a href="calculators/tax-calculator.html">Tax Calculator</a></li>
                        <li><a href="calculators/markup-calculator.html">Markup Calculator</a></li>
                        <li><a href="calculators/profit-margin-calculator.html">Profit Margin Calculator</a></li>
                    </ul>
                </div>

                <div class="category-card">
                    <h3>Converters</h3>
                    <ul>
                        <li><a href="calculators/currency-converter.html">Currency Converter</a></li>
                        <li><a href="calculators/length-converter.html">Length Converter</a></li>
                        <li><a href="calculators/weight-converter.html">Weight Converter</a></li>
                        <li><a href="calculators/temperature-converter.html">Temperature Converter</a></li>
                        <li><a href="calculators/time-converter.html">Time Converter</a></li>
                    </ul>
                </div>

                <div class="category-card">
                    <h3>Daily Use</h3>
                    <ul>
                        <li><a href="calculators/percentage-calculator.html">Percentage Calculator</a></li>
                        <li><a href="calculators/age-calculator.html">Age Calculator</a></li>
                        <li><a href="calculators/bmi-calculator.html">BMI Calculator</a></li>
                        <li><a href="calculators/gpa-calculator.html">GPA Calculator</a></li>
                        <li><a href="calculators/speed-calculator.html">Speed Calculator</a></li>
                    </ul>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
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
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                        <li><a href="privacy-policy.html">Privacy Policy</a></li>
                        <li><a href="terms-of-service.html">Terms of Service</a></li>
                    </ul>
                </div>
                <div class="footer__section">
                    <h4>Follow Us</h4>
                    <div class="social-links">
                        <a href="#" aria-label="Facebook">FB</a>
                        <a href="#" aria-label="Twitter">TW</a>
                        <a href="#" aria-label="Instagram">IG</a>
                    </div>
                </div>
            </div>
            <div class="footer__bottom">
                <p>&copy; 2026 Calculator Hub. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script src="assets/js/main.js"></script>
    <script src="assets/js/theme.js"></script>
</body>
</html>
```

---

## Phase 2: Styling (Day 2-3)

### Create `assets/css/main.css`:

```css
/* CSS Variables */
:root {
    --primary-color: #2563eb;
    --secondary-color: #10b981;
    --text-color: #1f2937;
    --bg-color: #ffffff;
    --card-bg: #f9fafb;
    --border-color: #e5e7eb;
    --shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.1);
    --transition: all 0.3s ease;
}

/* Reset */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
    line-height: 1.6;
    color: var(--text-color);
    background-color: var(--bg-color);
    transition: var(--transition);
}

/* Container */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Header */
.header {
    background: var(--bg-color);
    box-shadow: var(--shadow);
    position: sticky;
    top: 0;
    z-index: 100;
}

.header__content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
}

.logo h1 {
    font-size: 1.5rem;
    color: var(--primary-color);
}

.nav__list {
    display: flex;
    list-style: none;
    gap: 2rem;
}

.nav__list a {
    text-decoration: none;
    color: var(--text-color);
    font-weight: 500;
    transition: var(--transition);
}

.nav__list a:hover {
    color: var(--primary-color);
}

.theme-toggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 50%;
    transition: var(--transition);
}

.theme-toggle:hover {
    background: var(--card-bg);
}

/* Hero Section */
.hero {
    text-align: center;
    padding: 4rem 0;
    background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
    color: white;
}

.hero__title {
    font-size: 2.5rem;
    margin-bottom: 1rem;
}

.hero__subtitle {
    font-size: 1.2rem;
    margin-bottom: 2rem;
    opacity: 0.9;
}

.search-box {
    display: flex;
    max-width: 600px;
    margin: 0 auto;
    gap: 0.5rem;
}

.search-box__input {
    flex: 1;
    padding: 1rem;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
}

.search-box__button {
    padding: 1rem 2rem;
    background: var(--text-color);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    transition: var(--transition);
}

.search-box__button:hover {
    opacity: 0.9;
}

/* Sections */
.featured,
.categories {
    padding: 4rem 0;
}

.section-title {
    font-size: 2rem;
    text-align: center;
    margin-bottom: 3rem;
    color: var(--text-color);
}

/* Calculator Grid */
.calculator-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
}

.calculator-card {
    background: var(--card-bg);
    padding: 2rem;
    border-radius: 12px;
    text-align: center;
    text-decoration: none;
    color: var(--text-color);
    box-shadow: var(--shadow);
    transition: var(--transition);
}

.calculator-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
}

.calculator-card__icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.calculator-card__title {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
}

.calculator-card__description {
    color: #6b7280;
    font-size: 0.9rem;
}

/* Category Grid */
.category-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.category-card {
    background: var(--card-bg);
    padding: 2rem;
    border-radius: 12px;
    box-shadow: var(--shadow);
}

.category-card h3 {
    margin-bottom: 1rem;
    color: var(--primary-color);
}

.category-card ul {
    list-style: none;
}

.category-card li {
    margin-bottom: 0.5rem;
}

.category-card a {
    color: var(--text-color);
    text-decoration: none;
    transition: var(--transition);
}

.category-card a:hover {
    color: var(--primary-color);
    padding-left: 5px;
}

/* Footer */
.footer {
    background: var(--text-color);
    color: white;
    padding: 3rem 0 1rem;
    margin-top: 4rem;
}

.footer__content {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    margin-bottom: 2rem;
}

.footer__section h4 {
    margin-bottom: 1rem;
}

.footer__section ul {
    list-style: none;
}

.footer__section li {
    margin-bottom: 0.5rem;
}

.footer__section a {
    color: rgba(255, 255, 255, 0.8);
    text-decoration: none;
    transition: var(--transition);
}

.footer__section a:hover {
    color: white;
}

.social-links {
    display: flex;
    gap: 1rem;
}

.social-links a {
    display: inline-block;
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    text-align: center;
    line-height: 40px;
    transition: var(--transition);
}

.social-links a:hover {
    background: var(--primary-color);
}

.footer__bottom {
    text-align: center;
    padding-top: 2rem;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.6);
}

/* Buttons */
.btn {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background: var(--primary-color);
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-weight: 600;
    text-decoration: none;
    transition: var(--transition);
}

.btn:hover {
    opacity: 0.9;
    transform: translateY(-2px);
}

.btn-secondary {
    background: var(--secondary-color);
}
```

### Create `assets/css/dark-mode.css`:

```css
/* Dark Mode Styles */
body.dark-mode {
    --text-color: #f9fafb;
    --bg-color: #111827;
    --card-bg: #1f2937;
    --border-color: #374151;
}

body.dark-mode .hero {
    background: linear-gradient(135deg, #1e40af 0%, #059669 100%);
}

body.dark-mode .calculator-card__description,
body.dark-mode .category-card a {
    color: #9ca3af;
}
```

### Create `assets/css/responsive.css`:

```css
/* Responsive Styles */
@media (max-width: 768px) {
    .header__content {
        flex-wrap: wrap;
    }

    .nav__list {
        flex-direction: column;
        gap: 1rem;
        width: 100%;
        padding-top: 1rem;
    }

    .hero__title {
        font-size: 2rem;
    }

    .search-box {
        flex-direction: column;
    }

    .calculator-grid {
        grid-template-columns: 1fr;
    }

    .category-grid {
        grid-template-columns: 1fr;
    }

    .footer__content {
        grid-template-columns: 1fr;
    }
}

@media (max-width: 480px) {
    .hero__title {
        font-size: 1.5rem;
    }

    .section-title {
        font-size: 1.5rem;
    }
}
```

---

## Phase 3: JavaScript Functionality (Day 4-5)

### Create `assets/js/main.js`:

```javascript
// Main JavaScript File

// Search Functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.querySelector('.search-box__button');

    if (searchButton) {
        searchButton.addEventListener('click', performSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            // Simple search - redirect to calculator if found
            const calculators = {
                'basic': 'calculators/basic-calculator.html',
                'scientific': 'calculators/scientific-calculator.html',
                'emi': 'calculators/emi-calculator.html',
                'loan': 'calculators/emi-calculator.html',
                'interest': 'calculators/interest-calculator.html',
                'tax': 'calculators/tax-calculator.html',
                'bmi': 'calculators/bmi-calculator.html',
                'gpa': 'calculators/gpa-calculator.html',
                'percentage': 'calculators/percentage-calculator.html',
                'age': 'calculators/age-calculator.html',
                'currency': 'calculators/currency-converter.html',
                'length': 'calculators/length-converter.html',
                'weight': 'calculators/weight-converter.html',
                'temperature': 'calculators/temperature-converter.html',
                'speed': 'calculators/speed-calculator.html'
            };

            for (let key in calculators) {
                if (query.includes(key)) {
                    window.location.href = calculators[key];
                    return;
                }
            }

            alert('Calculator not found. Please try another search term.');
        }
    }
});

// Copy to Clipboard Function
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(function() {
            showNotification('Copied to clipboard!');
        }).catch(function(err) {
            console.error('Failed to copy:', err);
        });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showNotification('Copied to clipboard!');
    }
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 2000);
}

// Add animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Share Function
function shareResult(title, text) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: window.location.href
        }).catch(err => console.log('Error sharing:', err));
    } else {
        copyToClipboard(text);
    }
}

// Format Number
function formatNumber(num, decimals = 2) {
    return Number(num).toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

// Validate Number Input
function validateNumber(input) {
    const value = parseFloat(input);
    return !isNaN(value) && isFinite(value);
}
```

### Create `assets/js/theme.js`:

```javascript
// Dark Mode Toggle

const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = document.querySelector('.theme-toggle__icon');

// Check for saved theme preference
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
}

// Toggle theme
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
    });
}
```

### Create `assets/js/history.js`:

```javascript
// Calculation History Management

class CalculationHistory {
    constructor(maxItems = 20) {
        this.maxItems = maxItems;
        this.storageKey = 'calculator_history';
    }

    add(calculation) {
        let history = this.getAll();
        
        // Add timestamp
        calculation.timestamp = new Date().toISOString();
        
        // Add to beginning of array
        history.unshift(calculation);
        
        // Limit to maxItems
        if (history.length > this.maxItems) {
            history = history.slice(0, this.maxItems);
        }
        
        // Save to localStorage
        localStorage.setItem(this.storageKey, JSON.stringify(history));
    }

    getAll() {
        const history = localStorage.getItem(this.storageKey);
        return history ? JSON.parse(history) : [];
    }

    clear() {
        localStorage.removeItem(this.storageKey);
    }

    remove(index) {
        let history = this.getAll();
        history.splice(index, 1);
        localStorage.setItem(this.storageKey, JSON.stringify(history));
    }
}

// Export for use in calculator pages
window.CalculationHistory = CalculationHistory;
```

---

This implementation guide provides the foundation. Next, I'll create sample calculator pages with complete functionality.