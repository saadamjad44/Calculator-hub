// Advanced Search System with Fuzzy Matching

// Calculator Database with Keywords
const calculators = [
    {
        name: 'EMI Calculator',
        url: 'calculators/emi-calculator.html',
        keywords: ['emi', 'loan', 'mortgage', 'home loan', 'car loan', 'installment', 'قرض', 'قسط'],
        category: 'Finance',
        description: 'Calculate monthly loan EMI for Pakistan'
    },
    {
        name: 'Tax Calculator',
        url: 'calculators/tax-calculator.html',
        keywords: ['tax', 'income tax', 'salary', 'pakistan tax', 'ٹیکس', 'fbr'],
        category: 'Finance',
        description: 'Pakistan income tax calculator 2026'
    },
    {
        name: 'GPA Calculator',
        url: 'calculators/gpa-calculator.html',
        keywords: ['gpa', 'cgpa', 'grade', 'marks', 'university', 'student', 'نمبر'],
        category: 'Academic',
        description: 'Calculate your GPA and CGPA'
    },
    {
        name: 'Percentage Calculator',
        url: 'calculators/percentage-calculator.html',
        keywords: ['percentage', 'percent', '%', 'discount', 'marks', 'فیصد'],
        category: 'Daily Use',
        description: 'Calculate percentages easily'
    },
    {
        name: 'BMI Calculator',
        url: 'calculators/bmi-calculator.html',
        keywords: ['bmi', 'body mass index', 'weight', 'health', 'fitness', 'وزن'],
        category: 'Health',
        description: 'Calculate Body Mass Index'
    },
    {
        name: 'Currency Converter',
        url: 'calculators/currency-converter.html',
        keywords: ['currency', 'pkr', 'usd', 'dollar', 'rupee', 'exchange rate', 'کرنسی'],
        category: 'Converter',
        description: 'Convert PKR to USD, EUR, GBP'
    },
    {
        name: 'Interest Calculator',
        url: 'calculators/interest-calculator.html',
        keywords: ['interest', 'simple interest', 'compound interest', 'سود'],
        category: 'Finance',
        description: 'Calculate simple and compound interest'
    },
    {
        name: 'Age Calculator',
        url: 'calculators/age-calculator.html',
        keywords: ['age', 'birthday', 'date of birth', 'years old', 'عمر'],
        category: 'Daily Use',
        description: 'Calculate your exact age'
    },
    {
        name: 'Discount Calculator',
        url: 'calculators/discount-calculator.html',
        keywords: ['discount', 'sale', 'offer', 'shopping', 'price', 'رعایت'],
        category: 'Shopping',
        description: 'Calculate discount and savings'
    },
    {
        name: 'Markup Calculator',
        url: 'calculators/markup-calculator.html',
        keywords: ['markup', 'profit', 'selling price', 'business', 'منافع'],
        category: 'Finance',
        description: 'Calculate markup and selling price'
    },
    {
        name: 'Simple Calculator',
        url: 'calculators/simple-calculator.html',
        keywords: ['calculator', 'basic', 'arithmetic', 'add', 'subtract', 'multiply', 'divide', 'حساب'],
        category: 'Basic',
        description: 'Basic arithmetic calculator'
    },
    {
        name: 'Scientific Calculator',
        url: 'calculators/scientific-calculator.html',
        keywords: ['scientific', 'advanced', 'trigonometry', 'logarithm', 'sin', 'cos', 'tan', 'log'],
        category: 'Basic',
        description: 'Advanced scientific calculator'
    },
    {
        name: 'Temperature Converter',
        url: 'calculators/temperature-converter.html',
        keywords: ['temperature', 'celsius', 'fahrenheit', 'kelvin', 'weather', 'درجہ حرارت'],
        category: 'Converter',
        description: 'Convert Celsius, Fahrenheit, Kelvin'
    }
];

// Fuzzy Search Function
function fuzzySearch(query, text) {
    query = query.toLowerCase();
    text = text.toLowerCase();

    // Exact match
    if (text.includes(query)) return 100;

    // Character matching
    let score = 0;
    let queryIndex = 0;

    for (let i = 0; i < text.length && queryIndex < query.length; i++) {
        if (text[i] === query[queryIndex]) {
            score += 10;
            queryIndex++;
        }
    }

    return queryIndex === query.length ? score : 0;
}

// Search Function
function searchCalculators(query) {
    if (!query || query.length < 2) return [];

    const results = calculators.map(calc => {
        let score = 0;

        // Search in name
        score += fuzzySearch(query, calc.name) * 3;

        // Search in keywords
        calc.keywords.forEach(keyword => {
            score += fuzzySearch(query, keyword) * 2;
        });

        // Search in description
        score += fuzzySearch(query, calc.description);

        return { ...calc, score };
    })
    .filter(calc => calc.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6); // Top 6 results

    return results;
}

// Highlight matching text
function highlightMatch(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
}

// Display Search Results
function displayResults(results, query) {
    const searchResultsDiv = document.getElementById('searchResults');

    if (!searchResultsDiv) return;

    if (results.length === 0) {
        searchResultsDiv.innerHTML = '<div class="suggestion-item">No calculators found</div>';
        searchResultsDiv.classList.remove('hidden');
        return;
    }

    searchResultsDiv.innerHTML = results.map(calc => `
        <a href="${calc.url}" class="suggestion-item">
            <div style="font-weight: 600; margin-bottom: 0.25rem;">
                ${highlightMatch(calc.name, query)}
            </div>
            <div style="font-size: 0.85rem; color: #6b7280;">
                ${calc.description}
            </div>
            <div style="font-size: 0.75rem; color: #9ca3af; margin-top: 0.25rem;">
                ${calc.category}
            </div>
        </a>
    `).join('');

    searchResultsDiv.classList.remove('hidden');
}

// Event Listeners
const searchInput = document.getElementById('searchInput');
const searchResultsDiv = document.getElementById('searchResults');

if (searchInput && searchResultsDiv) {
    let searchTimeout;

    searchInput.addEventListener('input', function() {
        const query = this.value.trim();

        clearTimeout(searchTimeout);

        if (query.length < 2) {
            searchResultsDiv.classList.add('hidden');
            return;
        }

        // Debounce search
        searchTimeout = setTimeout(() => {
            const results = searchCalculators(query);
            displayResults(results, query);
        }, 300);
    });

    searchInput.addEventListener('focus', function() {
        if (this.value.trim().length >= 2) {
            searchResultsDiv.classList.remove('hidden');
        }
    });

    // Close on click outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-box')) {
            searchResultsDiv.classList.add('hidden');
        }
    });

    // Keyboard navigation
    let selectedIndex = -1;

    searchInput.addEventListener('keydown', function(e) {
        const suggestions = document.querySelectorAll('.suggestion-item');

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            selectedIndex = Math.min(selectedIndex + 1, suggestions.length - 1);
            updateSelection(suggestions);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            selectedIndex = Math.max(selectedIndex - 1, -1);
            updateSelection(suggestions);
        } else if (e.key === 'Enter' && selectedIndex >= 0) {
            e.preventDefault();
            suggestions[selectedIndex].click();
        } else if (e.key === 'Escape') {
            searchResultsDiv.classList.add('hidden');
            selectedIndex = -1;
        }
    });

    function updateSelection(suggestions) {
        suggestions.forEach((item, index) => {
            if (index === selectedIndex) {
                item.style.background = 'var(--card-bg)';
                item.scrollIntoView({ block: 'nearest' });
            } else {
                item.style.background = '';
            }
        });
    }
}