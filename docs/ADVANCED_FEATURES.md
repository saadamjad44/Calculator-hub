# Advanced Features & Future Enhancements

## Phase 2: Advanced Features (Month 4-6)

### 1. API Integration

#### Currency Converter API
```javascript
// Free API options for currency conversion

// Option 1: ExchangeRate-API (Free tier: 1,500 requests/month)
const API_URL = 'https://api.exchangerate-api.com/v4/latest/USD';

async function getCurrencyRates() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        return data.rates;
    } catch (error) {
        console.error('Error fetching rates:', error);
        return null;
    }
}

// Option 2: Fixer.io (Free tier: 100 requests/month)
const FIXER_API = 'http://data.fixer.io/api/latest?access_key=YOUR_KEY';

// Option 3: CurrencyAPI (Free tier: 300 requests/month)
const CURRENCY_API = 'https://api.currencyapi.com/v3/latest?apikey=YOUR_KEY';

// Usage in currency converter
async function convertCurrency(amount, from, to) {
    const rates = await getCurrencyRates();
    if (!rates) return null;
    
    // Convert to USD first, then to target currency
    const amountInUSD = amount / rates[from];
    const result = amountInUSD * rates[to];
    
    return result;
}
```

#### Implementation Example
```javascript
// assets/js/calculators/currency.js (Advanced Version)

let cachedRates = null;
let lastFetch = null;
const CACHE_DURATION = 3600000; // 1 hour

async function fetchRates() {
    // Check cache
    if (cachedRates && lastFetch && (Date.now() - lastFetch < CACHE_DURATION)) {
        return cachedRates;
    }
    
    try {
        const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
        const data = await response.json();
        
        cachedRates = data.rates;
        lastFetch = Date.now();
        
        // Save to localStorage
        localStorage.setItem('currencyRates', JSON.stringify(cachedRates));
        localStorage.setItem('ratesTimestamp', lastFetch.toString());
        
        return cachedRates;
    } catch (error) {
        // Fallback to localStorage
        const stored = localStorage.getItem('currencyRates');
        if (stored) {
            return JSON.parse(stored);
        }
        throw error;
    }
}

document.getElementById('currencyForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const amount = parseFloat(document.getElementById('amount').value);
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    
    // Show loading
    document.getElementById('loading').style.display = 'block';
    document.getElementById('result').style.display = 'none';
    
    try {
        const rates = await fetchRates();
        
        // Convert
        const fromRate = rates[from] || 1;
        const toRate = rates[to] || 1;
        const result = (amount / fromRate) * toRate;
        
        // Display
        document.getElementById('resultAmount').textContent = result.toFixed(2);
        document.getElementById('resultCurrency').textContent = to;
        document.getElementById('exchangeRate').textContent = 
            `1 ${from} = ${(toRate / fromRate).toFixed(4)} ${to}`;
        
        document.getElementById('loading').style.display = 'none';
        document.getElementById('result').style.display = 'block';
        
    } catch (error) {
        alert('Failed to fetch exchange rates. Please try again.');
        document.getElementById('loading').style.display = 'none';
    }
});
```

---

### 2. Progressive Web App (PWA)

#### manifest.json
```json
{
  "name": "Calculator Hub",
  "short_name": "CalcHub",
  "description": "Free online calculators and converters",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#2563eb",
  "orientation": "portrait-primary",
  "icons": [
    {
      "src": "/images/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png"
    },
    {
      "src": "/images/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png"
    },
    {
      "src": "/images/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png"
    },
    {
      "src": "/images/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png"
    },
    {
      "src": "/images/icon-152x152.png",
      "sizes": "152x152",
      "type": "image/png"
    },
    {
      "src": "/images/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/images/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png"
    },
    {
      "src": "/images/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

#### Service Worker (sw.js)
```javascript
const CACHE_NAME = 'calculator-hub-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/assets/css/main.css',
  '/assets/css/dark-mode.css',
  '/assets/js/main.js',
  '/assets/js/theme.js',
  '/calculators/percentage-calculator.html',
  '/calculators/bmi-calculator.html',
  '/calculators/emi-calculator.html'
];

// Install event
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// Fetch event
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }
        return fetch(event.request);
      }
    )
  );
});

// Activate event
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
```

#### Register Service Worker
```javascript
// Add to main.js
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(registration => {
        console.log('SW registered:', registration);
      })
      .catch(error => {
        console.log('SW registration failed:', error);
      });
  });
}
```

---

### 3. Advanced Calculator Features

#### Chart Integration (Chart.js)
```html
<!-- Add to calculator pages -->
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

```javascript
// EMI Calculator with Chart
function displayEMIChart(principal, totalInterest) {
    const ctx = document.getElementById('emiChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Principal Amount', 'Total Interest'],
            datasets: [{
                data: [principal, totalInterest],
                backgroundColor: ['#2563eb', '#10b981'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                },
                title: {
                    display: true,
                    text: 'Loan Breakdown'
                }
            }
        }
    });
}
```

#### Amortization Schedule
```javascript
function generateAmortizationSchedule(principal, rate, years) {
    const monthlyRate = rate / 12 / 100;
    const months = years * 12;
    
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                (Math.pow(1 + monthlyRate, months) - 1);
    
    let balance = principal;
    const schedule = [];
    
    for (let month = 1; month <= months; month++) {
        const interest = balance * monthlyRate;
        const principalPaid = emi - interest;
        balance -= principalPaid;
        
        schedule.push({
            month: month,
            emi: emi,
            principal: principalPaid,
            interest: interest,
            balance: Math.max(0, balance)
        });
    }
    
    return schedule;
}

function displaySchedule(schedule) {
    const tableBody = document.getElementById('scheduleTable');
    
    // Show first 12 months and last 12 months
    const displayMonths = [
        ...schedule.slice(0, 12),
        ...schedule.slice(-12)
    ];
    
    tableBody.innerHTML = displayMonths.map(row => `
        <tr>
            <td>${row.month}</td>
            <td>₹${row.emi.toFixed(0)}</td>
            <td>₹${row.principal.toFixed(0)}</td>
            <td>₹${row.interest.toFixed(0)}</td>
            <td>₹${row.balance.toFixed(0)}</td>
        </tr>
    `).join('');
}
```

---

### 4. Export & Print Features

#### Export to PDF
```javascript
// Using jsPDF library
function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Add content
    doc.setFontSize(20);
    doc.text('EMI Calculator Result', 20, 20);
    
    doc.setFontSize(12);
    doc.text(`Loan Amount: ₹${principal}`, 20, 40);
    doc.text(`Interest Rate: ${rate}%`, 20, 50);
    doc.text(`Tenure: ${years} years`, 20, 60);
    doc.text(`Monthly EMI: ₹${emi}`, 20, 80);
    doc.text(`Total Interest: ₹${totalInterest}`, 20, 90);
    doc.text(`Total Amount: ₹${totalAmount}`, 20, 100);
    
    // Save
    doc.save('emi-calculation.pdf');
}
```

#### Print Functionality
```javascript
function printResult() {
    const printWindow = window.open('', '', 'height=600,width=800');
    
    printWindow.document.write('<html><head><title>EMI Calculation</title>');
    printWindow.document.write('<style>body{font-family:Arial;padding:20px;}</style>');
    printWindow.document.write('</head><body>');
    printWindow.document.write(document.getElementById('results').innerHTML);
    printWindow.document.write('</body></html>');
    
    printWindow.document.close();
    printWindow.print();
}
```

---

### 5. User Accounts & Saved Calculations

#### Firebase Integration (Optional)
```javascript
// Firebase configuration
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "calculator-hub.firebaseapp.com",
    projectId: "calculator-hub",
    storageBucket: "calculator-hub.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Save calculation to cloud
async function saveCalculation(userId, calculationType, data) {
    try {
        await db.collection('calculations').add({
            userId: userId,
            type: calculationType,
            data: data,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        });
        console.log('Calculation saved');
    } catch (error) {
        console.error('Error saving:', error);
    }
}

// Retrieve user calculations
async function getUserCalculations(userId) {
    try {
        const snapshot = await db.collection('calculations')
            .where('userId', '==', userId)
            .orderBy('timestamp', 'desc')
            .limit(20)
            .get();
        
        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
    } catch (error) {
        console.error('Error fetching:', error);
        return [];
    }
}
```

---

### 6. Advanced Search & Filtering

#### Search with Autocomplete
```javascript
const calculators = [
    { name: 'EMI Calculator', url: '/calculators/emi-calculator.html', keywords: ['loan', 'emi', 'mortgage'] },
    { name: 'BMI Calculator', url: '/calculators/bmi-calculator.html', keywords: ['body', 'mass', 'index', 'weight'] },
    { name: 'Percentage Calculator', url: '/calculators/percentage-calculator.html', keywords: ['percent', '%', 'discount'] },
    // ... more calculators
];

function searchCalculators(query) {
    query = query.toLowerCase();
    
    return calculators.filter(calc => {
        return calc.name.toLowerCase().includes(query) ||
               calc.keywords.some(keyword => keyword.includes(query));
    });
}

// Autocomplete implementation
const searchInput = document.getElementById('searchInput');
const suggestionsDiv = document.getElementById('suggestions');

searchInput.addEventListener('input', function() {
    const query = this.value.trim();
    
    if (query.length < 2) {
        suggestionsDiv.style.display = 'none';
        return;
    }
    
    const results = searchCalculators(query);
    
    if (results.length === 0) {
        suggestionsDiv.style.display = 'none';
        return;
    }
    
    suggestionsDiv.innerHTML = results.map(calc => `
        <a href="${calc.url}" class="suggestion-item">
            ${calc.name}
        </a>
    `).join('');
    
    suggestionsDiv.style.display = 'block';
});
```

---

### 7. Multi-Language Support

#### Language Switcher
```javascript
const translations = {
    en: {
        title: 'Calculator Hub',
        calculate: 'Calculate',
        result: 'Result',
        clear: 'Clear'
    },
    ur: {
        title: 'کیلکولیٹر ہب',
        calculate: 'حساب کریں',
        result: 'نتیجہ',
        clear: 'صاف کریں'
    }
};

let currentLang = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updatePageText();
}

function updatePageText() {
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        element.textContent = translations[currentLang][key];
    });
}

// Usage in HTML
// <button data-i18n="calculate">Calculate</button>
```

---

### 8. Comparison Tools

#### Loan Comparison Calculator
```javascript
function compareLoanOptions(loans) {
    return loans.map(loan => {
        const monthlyRate = loan.rate / 12 / 100;
        const months = loan.years * 12;
        
        const emi = (loan.principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / 
                    (Math.pow(1 + monthlyRate, months) - 1);
        
        const totalAmount = emi * months;
        const totalInterest = totalAmount - loan.principal;
        
        return {
            ...loan,
            emi: emi,
            totalAmount: totalAmount,
            totalInterest: totalInterest
        };
    }).sort((a, b) => a.totalAmount - b.totalAmount);
}

// Usage
const loanOptions = [
    { bank: 'Bank A', principal: 1000000, rate: 8.5, years: 20 },
    { bank: 'Bank B', principal: 1000000, rate: 8.0, years: 20 },
    { bank: 'Bank C', principal: 1000000, rate: 9.0, years: 20 }
];

const comparison = compareLoanOptions(loanOptions);
displayComparison(comparison);
```

---

### 9. Email Results

#### EmailJS Integration
```javascript
// Include EmailJS library
// <script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>

emailjs.init("YOUR_PUBLIC_KEY");

function emailResult(calculationType, result) {
    const templateParams = {
        to_email: document.getElementById('userEmail').value,
        calculator_type: calculationType,
        result_data: JSON.stringify(result, null, 2)
    };
    
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(response => {
            alert('Result sent to your email!');
        })
        .catch(error => {
            alert('Failed to send email. Please try again.');
        });
}
```

---

### 10. Analytics & Tracking

#### Custom Event Tracking
```javascript
// Track calculator usage
function trackCalculatorUse(calculatorName, inputs, result) {
    // Google Analytics 4
    gtag('event', 'calculator_use', {
        calculator_name: calculatorName,
        input_values: JSON.stringify(inputs),
        result_value: result
    });
    
    // Facebook Pixel (if using)
    fbq('track', 'CalculatorUse', {
        calculator: calculatorName
    });
}

// Track engagement
function trackEngagement(action, label) {
    gtag('event', action, {
        event_category: 'engagement',
        event_label: label
    });
}

// Usage
document.getElementById('copyButton').addEventListener('click', () => {
    trackEngagement('copy_result', 'EMI Calculator');
});

document.getElementById('shareButton').addEventListener('click', () => {
    trackEngagement('share_result', 'EMI Calculator');
});
```

---

## Performance Optimization

### Image Optimization
```bash
# Convert images to WebP
cwebp input.png -q 80 -o output.webp

# Responsive images
<picture>
  <source srcset="image.webp" type="image/webp">
  <source srcset="image.jpg" type="image/jpeg">
  <img src="image.jpg" alt="Description">
</picture>
```

### Code Splitting
```javascript
// Lazy load calculator scripts
function loadCalculator(calculatorName) {
    const script = document.createElement('script');
    script.src = `/assets/js/calculators/${calculatorName}.js`;
    script.async = true;
    document.body.appendChild(script);
}

// Load only when needed
if (window.location.pathname.includes('emi-calculator')) {
    loadCalculator('emi');
}
```

### CSS Optimization
```css
/* Critical CSS - inline in <head> */
/* Non-critical CSS - load async */
<link rel="preload" href="assets/css/main.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="assets/css/main.css"></noscript>
```

---

These advanced features will significantly enhance your calculator hub's functionality and user experience!