# Quick Start Guide - Build Your First Calculator

## 30-Minute Quick Start

This guide will help you create your first working calculator in 30 minutes.

---

## Step 1: Setup (5 minutes)

### Create Project Folder
```bash
mkdir calculator-hub
cd calculator-hub
mkdir -p assets/css assets/js/calculators calculators assets/images
```

### Create Basic Files
```bash
touch index.html
touch assets/css/main.css
touch assets/css/dark-mode.css
touch assets/js/main.js
touch assets/js/theme.js
touch calculators/percentage-calculator.html
touch assets/js/calculators/percentage.js
```

---

## Step 2: Create Homepage (10 minutes)

### `index.html` - Minimal Version
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculator Hub - Free Online Calculators</title>
    <link rel="stylesheet" href="assets/css/main.css">
    <link rel="stylesheet" href="assets/css/dark-mode.css">
</head>
<body>
    <header>
        <div class="container">
            <h1>Calculator Hub</h1>
            <button id="themeToggle">🌙</button>
        </div>
    </header>

    <main>
        <section class="hero">
            <h2>Free Online Calculators</h2>
            <p>Fast, accurate, and easy-to-use tools</p>
        </section>

        <section class="calculators">
            <div class="container">
                <h2>Popular Calculators</h2>
                <div class="grid">
                    <a href="calculators/percentage-calculator.html" class="card">
                        <div class="icon">%</div>
                        <h3>Percentage Calculator</h3>
                        <p>Calculate percentages easily</p>
                    </a>
                    <!-- Add more calculators here -->
                </div>
            </div>
        </section>
    </main>

    <footer>
        <p>&copy; 2026 Calculator Hub</p>
    </footer>

    <script src="assets/js/theme.js"></script>
</body>
</html>
```

---

## Step 3: Add Styles (5 minutes)

### `assets/css/main.css` - Essential Styles
```css
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: #2563eb;
    --bg: #ffffff;
    --text: #1f2937;
    --card-bg: #f9fafb;
}

body {
    font-family: system-ui, -apple-system, sans-serif;
    background: var(--bg);
    color: var(--text);
    line-height: 1.6;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

header {
    background: var(--bg);
    padding: 1rem 0;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

header .container {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

header h1 {
    color: var(--primary);
    font-size: 1.5rem;
}

#themeToggle {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    padding: 0.5rem;
}

.hero {
    text-align: center;
    padding: 4rem 2rem;
    background: linear-gradient(135deg, var(--primary), #10b981);
    color: white;
}

.hero h2 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
}

.calculators {
    padding: 4rem 0;
}

.calculators h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: 2rem;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
}

.card {
    background: var(--card-bg);
    padding: 2rem;
    border-radius: 12px;
    text-align: center;
    text-decoration: none;
    color: var(--text);
    transition: transform 0.3s;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.card:hover {
    transform: translateY(-5px);
}

.card .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.card h3 {
    margin-bottom: 0.5rem;
}

.card p {
    color: #6b7280;
    font-size: 0.9rem;
}

footer {
    background: var(--text);
    color: white;
    text-align: center;
    padding: 2rem;
    margin-top: 4rem;
}

/* Responsive */
@media (max-width: 768px) {
    .hero h2 {
        font-size: 2rem;
    }
    
    .grid {
        grid-template-columns: 1fr;
    }
}
```

### `assets/css/dark-mode.css`
```css
body.dark-mode {
    --bg: #111827;
    --text: #f9fafb;
    --card-bg: #1f2937;
}
```

---

## Step 4: Add Dark Mode (2 minutes)

### `assets/js/theme.js`
```javascript
const toggle = document.getElementById('themeToggle');
const body = document.body;

// Load saved theme
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggle.textContent = '☀️';
}

// Toggle theme
toggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    if (body.classList.contains('dark-mode')) {
        toggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        toggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});
```

---

## Step 5: Create First Calculator (8 minutes)

### `calculators/percentage-calculator.html`
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Percentage Calculator - Calculator Hub</title>
    <link rel="stylesheet" href="../assets/css/main.css">
    <link rel="stylesheet" href="../assets/css/dark-mode.css">
    <style>
        .calculator-page {
            max-width: 800px;
            margin: 2rem auto;
            padding: 0 20px;
        }
        
        .calc-card {
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 12px;
            margin-bottom: 2rem;
        }
        
        .form-group {
            margin-bottom: 1.5rem;
        }
        
        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-weight: 600;
        }
        
        .form-group input {
            width: 100%;
            padding: 0.75rem;
            border: 2px solid #e5e7eb;
            border-radius: 8px;
            font-size: 1rem;
            background: var(--bg);
            color: var(--text);
        }
        
        .btn {
            width: 100%;
            padding: 1rem;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
        }
        
        .btn:hover {
            opacity: 0.9;
        }
        
        .result {
            margin-top: 1.5rem;
            padding: 1.5rem;
            background: var(--primary);
            color: white;
            border-radius: 8px;
            text-align: center;
            font-size: 1.5rem;
            font-weight: 700;
            display: none;
        }
        
        .info {
            background: var(--card-bg);
            padding: 2rem;
            border-radius: 12px;
            line-height: 1.8;
        }
        
        .info h2 {
            color: var(--primary);
            margin-bottom: 1rem;
        }
    </style>
</head>
<body>
    <header>
        <div class="container">
            <a href="../index.html"><h1>Calculator Hub</h1></a>
            <button id="themeToggle">🌙</button>
        </div>
    </header>

    <main class="calculator-page">
        <h1>Percentage Calculator</h1>
        <p style="margin-bottom: 2rem; color: #6b7280;">Calculate percentages quickly and easily</p>

        <div class="calc-card">
            <h3>What is X% of Y?</h3>
            <form id="calcForm">
                <div class="form-group">
                    <label>Percentage (%)</label>
                    <input type="number" id="percent" placeholder="e.g., 20" required>
                </div>
                <div class="form-group">
                    <label>Number</label>
                    <input type="number" id="number" placeholder="e.g., 500" required>
                </div>
                <button type="submit" class="btn">Calculate</button>
            </form>
            <div id="result" class="result"></div>
        </div>

        <div class="info">
            <h2>How to Calculate Percentage</h2>
            <p>To calculate what percentage X is of Y, use this formula:</p>
            <p><strong>Result = (Percentage ÷ 100) × Number</strong></p>
            
            <h3 style="margin-top: 1.5rem;">Example:</h3>
            <p>What is 20% of 500?</p>
            <p>Result = (20 ÷ 100) × 500 = 100</p>
            
            <h3 style="margin-top: 1.5rem;">Common Uses:</h3>
            <ul style="margin-left: 1.5rem;">
                <li>Calculate discounts</li>
                <li>Find tax amounts</li>
                <li>Determine tips</li>
                <li>Calculate interest</li>
            </ul>
        </div>
    </main>

    <footer>
        <p>&copy; 2026 Calculator Hub</p>
    </footer>

    <script src="../assets/js/theme.js"></script>
    <script src="../assets/js/calculators/percentage.js"></script>
</body>
</html>
```

### `assets/js/calculators/percentage.js`
```javascript
document.getElementById('calcForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const percent = parseFloat(document.getElementById('percent').value);
    const number = parseFloat(document.getElementById('number').value);
    
    if (isNaN(percent) || isNaN(number)) {
        alert('Please enter valid numbers');
        return;
    }
    
    const result = (percent / 100) * number;
    
    const resultDiv = document.getElementById('result');
    resultDiv.textContent = `Result: ${result.toFixed(2)}`;
    resultDiv.style.display = 'block';
});
```

---

## Step 6: Test Locally

### Open in Browser
1. Open `index.html` in your browser
2. Click on "Percentage Calculator"
3. Test the calculator:
   - Enter 20 for percentage
   - Enter 500 for number
   - Click Calculate
   - Should show: Result: 100.00
4. Test dark mode toggle
5. Test on mobile (browser dev tools)

---

## Next Steps

### Add More Calculators (Copy & Modify)
1. Copy `percentage-calculator.html`
2. Rename to `bmi-calculator.html`
3. Modify the form fields
4. Update the calculation logic
5. Add to homepage grid

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
```

---

## Common Issues & Solutions

### Issue: Styles not loading
**Solution:** Check file paths are correct (use `../` for parent directory)

### Issue: JavaScript not working
**Solution:** Check browser console for errors (F12)

### Issue: Dark mode not persisting
**Solution:** Check localStorage is enabled in browser

### Issue: Calculator not calculating
**Solution:** Check input validation and formula

---

## Expansion Checklist

Once your first calculator works:

**Week 1:**
- [ ] Add 5 more calculators
- [ ] Create About page
- [ ] Create Contact page
- [ ] Add Privacy Policy

**Week 2:**
- [ ] Improve styling
- [ ] Add more content to each page
- [ ] Optimize for mobile
- [ ] Test on different browsers

**Week 3:**
- [ ] Add meta tags for SEO
- [ ] Create sitemap.xml
- [ ] Create robots.txt
- [ ] Deploy to production

**Week 4:**
- [ ] Submit to Google Search Console
- [ ] Set up Google Analytics
- [ ] Start content marketing
- [ ] Share on social media

---

## Calculator Templates

### Simple Input/Output Calculator
```javascript
// Template for basic calculators
document.getElementById('form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get inputs
    const input1 = parseFloat(document.getElementById('input1').value);
    const input2 = parseFloat(document.getElementById('input2').value);
    
    // Validate
    if (isNaN(input1) || isNaN(input2)) {
        alert('Please enter valid numbers');
        return;
    }
    
    // Calculate
    const result = input1 + input2; // Your formula here
    
    // Display
    document.getElementById('result').textContent = result.toFixed(2);
    document.getElementById('result').style.display = 'block';
});
```

### Multi-Step Calculator
```javascript
// Template for complex calculators (like EMI)
function calculateEMI(principal, rate, years) {
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    
    const totalAmount = emi * months;
    const totalInterest = totalAmount - principal;
    
    return {
        emi: emi,
        totalAmount: totalAmount,
        totalInterest: totalInterest
    };
}

// Usage
document.getElementById('emiForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const principal = parseFloat(document.getElementById('principal').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const years = parseFloat(document.getElementById('years').value);
    
    const result = calculateEMI(principal, rate, years);
    
    document.getElementById('emi').textContent = result.emi.toFixed(2);
    document.getElementById('total').textContent = result.totalAmount.toFixed(2);
    document.getElementById('interest').textContent = result.totalInterest.toFixed(2);
});
```

### Converter Template
```javascript
// Template for unit converters
const conversions = {
    'km-miles': 0.621371,
    'miles-km': 1.60934,
    'kg-lbs': 2.20462,
    'lbs-kg': 0.453592
};

document.getElementById('convertForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const value = parseFloat(document.getElementById('value').value);
    const from = document.getElementById('from').value;
    const to = document.getElementById('to').value;
    
    const conversionKey = `${from}-${to}`;
    const factor = conversions[conversionKey];
    
    if (!factor) {
        alert('Conversion not supported');
        return;
    }
    
    const result = value * factor;
    document.getElementById('result').textContent = result.toFixed(2);
});
```

---

## Resources

### Learning Resources
- HTML/CSS: https://www.w3schools.com
- JavaScript: https://javascript.info
- SEO: https://moz.com/beginners-guide-to-seo

### Tools
- Code Editor: VS Code (https://code.visualstudio.com)
- Browser Testing: Chrome DevTools
- Performance: Google PageSpeed Insights
- SEO: Google Search Console

### Communities
- Stack Overflow: https://stackoverflow.com
- Reddit: r/webdev, r/SEO
- Discord: Web Dev communities

---

## Success Tips

1. **Start Simple:** Don't try to build everything at once
2. **Test Often:** Test after every change
3. **Mobile First:** Design for mobile, then desktop
4. **Content Quality:** Focus on helpful, accurate content
5. **SEO Patience:** Results take 3-6 months
6. **User Feedback:** Listen to your users
7. **Consistent Updates:** Add new calculators regularly
8. **Performance:** Keep it fast and lightweight

---

## Congratulations! 🎉

You now have a working calculator website! Keep building, testing, and improving. Success comes from consistency and quality.

**Remember:** Every successful website started with a single page. Keep going!