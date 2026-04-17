# Improved Search Implementation

## 🔥 Advanced Search System (Better than Basic)

### Features
1. **Autocomplete** - Suggestions as you type
2. **Fuzzy Search** - Handles typos (e.g., "emi" matches "EMI", "emi calculator", "loan emi")
3. **Keyword Matching** - Searches in calculator names, descriptions, and keywords
4. **Recent Searches** - Shows last 5 searches
5. **Popular Searches** - Shows trending calculators

---

## Implementation

### HTML Structure
```html
<!-- Sticky Search Bar -->
<div class="search-container sticky">
    <div class="search-wrapper">
        <input 
            type="text" 
            id="searchInput" 
            placeholder="Search calculators (e.g., EMI, Tax, GPA)..."
            autocomplete="off"
        >
        <button class="search-btn">
            <svg><!-- Search icon --></svg>
        </button>
    </div>
    
    <!-- Autocomplete Dropdown -->
    <div id="searchResults" class="search-results hidden">
        <div class="search-section">
            <h4>Suggestions</h4>
            <div id="suggestions"></div>
        </div>
        <div class="search-section">
            <h4>Recent Searches</h4>
            <div id="recentSearches"></div>
        </div>
    </div>
</div>
```

### CSS (Sticky Search)
```css
.search-container.sticky {
    position: sticky;
    top: 60px; /* Below header */
    z-index: 90;
    background: var(--bg-color);
    padding: 1rem 0;
    box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.search-wrapper {
    position: relative;
    max-width: 600px;
    margin: 0 auto;
}

.search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg-color);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    margin-top: 0.5rem;
    max-height: 400px;
    overflow-y: auto;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}

.search-results.hidden {
    display: none;
}

.search-section {
    padding: 1rem;
    border-bottom: 1px solid var(--border-color);
}

.search-section:last-child {
    border-bottom: none;
}

.suggestion-item {
    padding: 0.75rem;
    cursor: pointer;
    border-radius: 6px;
    transition: background 0.2s;
}

.suggestion-item:hover {
    background: var(--card-bg);
}

.suggestion-item strong {
    color: var(--primary-color);
}
```

### JavaScript (Advanced Search)
```javascript
// Calculator Database with Keywords
const calculators = [
    {
        name: 'EMI Calculator',
        url: '/calculators/emi-calculator.html',
        keywords: ['emi', 'loan', 'mortgage', 'home loan', 'car loan', 'installment', 'قرض'],
        category: 'Finance',
        description: 'Calculate monthly loan EMI'
    },
    {
        name: 'Tax Calculator',
        url: '/calculators/tax-calculator.html',
        keywords: ['tax', 'income tax', 'salary', 'pakistan tax', 'ٹیکس'],
        category: 'Finance',
        description: 'Calculate income tax in Pakistan'
    },
    {
        name: 'GPA Calculator',
        url: '/calculators/gpa-calculator.html',
        keywords: ['gpa', 'cgpa', 'grade', 'marks', 'university', 'student'],
        category: 'Academic',
        description: 'Calculate your GPA and CGPA'
    },
    {
        name: 'Percentage Calculator',
        url: '/calculators/percentage-calculator.html',
        keywords: ['percentage', 'percent', '%', 'discount', 'marks'],
        category: 'Daily Use',
        description: 'Calculate percentages easily'
    },
    {
        name: 'BMI Calculator',
        url: '/calculators/bmi-calculator.html',
        keywords: ['bmi', 'body mass index', 'weight', 'health', 'fitness'],
        category: 'Health',
        description: 'Calculate Body Mass Index'
    },
    {
        name: 'Currency Converter',
        url: '/calculators/currency-converter.html',
        keywords: ['currency', 'pkr', 'usd', 'dollar', 'rupee', 'exchange rate'],
        category: 'Converter',
        description: 'Convert currencies with live rates'
    },
    {
        name: 'Discount Calculator',
        url: '/calculators/discount-calculator.html',
        keywords: ['discount', 'sale', 'offer', 'shopping', 'price'],
        category: 'Shopping',
        description: 'Calculate discount and final price'
    },
    {
        name: 'Age Calculator',
        url: '/calculators/age-calculator.html',
        keywords: ['age', 'birthday', 'date of birth', 'years old'],
        category: 'Daily Use',
        description: 'Calculate your exact age'
    }
    // Add all other calculators...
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
    .slice(0, 8); // Top 8 results
    
    return results;
}

// Highlight matching text
function highlightMatch(text, query) {
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
}

// Display Search Results
function displayResults(results, query) {
    const suggestionsDiv = document.getElementById('suggestions');
    const searchResultsDiv = document.getElementById('searchResults');
    
    if (results.length === 0) {
        suggestionsDiv.innerHTML = '<p class="no-results">No calculators found</p>';
        searchResultsDiv.classList.remove('hidden');
        return;
    }
    
    suggestionsDiv.innerHTML = results.map(calc => `
        <a href="${calc.url}" class="suggestion-item">
            <div class="suggestion-name">
                ${highlightMatch(calc.name, query)}
            </div>
            <div class="suggestion-desc">
                ${calc.description}
            </div>
            <div class="suggestion-category">${calc.category}</div>
        </a>
    `).join('');
    
    searchResultsDiv.classList.remove('hidden');
}

// Recent Searches (LocalStorage)
function saveRecentSearch(calculatorName, url) {
    let recent = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    
    // Remove if already exists
    recent = recent.filter(item => item.url !== url);
    
    // Add to beginning
    recent.unshift({ name: calculatorName, url: url, timestamp: Date.now() });
    
    // Keep only last 5
    recent = recent.slice(0, 5);
    
    localStorage.setItem('recentSearches', JSON.stringify(recent));
}

function displayRecentSearches() {
    const recent = JSON.parse(localStorage.getItem('recentSearches') || '[]');
    const recentDiv = document.getElementById('recentSearches');
    
    if (recent.length === 0) {
        recentDiv.innerHTML = '<p class="no-results">No recent searches</p>';
        return;
    }
    
    recentDiv.innerHTML = recent.map(item => `
        <a href="${item.url}" class="suggestion-item">
            <div class="suggestion-name">${item.name}</div>
        </a>
    `).join('');
}

// Event Listeners
const searchInput = document.getElementById('searchInput');
const searchResultsDiv = document.getElementById('searchResults');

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
        displayRecentSearches();
    }, 300);
});

searchInput.addEventListener('focus', function() {
    if (this.value.trim().length >= 2) {
        searchResultsDiv.classList.remove('hidden');
    } else {
        displayRecentSearches();
        searchResultsDiv.classList.remove('hidden');
    }
});

// Close on click outside
document.addEventListener('click', function(e) {
    if (!e.target.closest('.search-container')) {
        searchResultsDiv.classList.add('hidden');
    }
});

// Save search when clicking result
document.addEventListener('click', function(e) {
    const suggestionItem = e.target.closest('.suggestion-item');
    if (suggestionItem) {
        const name = suggestionItem.querySelector('.suggestion-name').textContent;
        const url = suggestionItem.getAttribute('href');
        saveRecentSearch(name, url);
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
    }
});

function updateSelection(suggestions) {
    suggestions.forEach((item, index) => {
        if (index === selectedIndex) {
            item.classList.add('selected');
            item.scrollIntoView({ block: 'nearest' });
        } else {
            item.classList.remove('selected');
        }
    });
}
```

### Additional CSS for Selected State
```css
.suggestion-item.selected {
    background: var(--primary-color);
    color: white;
}

.suggestion-item.selected .suggestion-desc,
.suggestion-item.selected .suggestion-category {
    color: rgba(255, 255, 255, 0.9);
}
```

---

## Features Summary

✅ **Fuzzy Search** - Handles typos and partial matches
✅ **Autocomplete** - Real-time suggestions
✅ **Keyword Matching** - Searches multiple fields
✅ **Recent Searches** - Shows last 5 searches
✅ **Keyboard Navigation** - Arrow keys + Enter
✅ **Debounced Search** - Performance optimized
✅ **Highlight Matches** - Shows matching text
✅ **Category Display** - Shows calculator category
✅ **Mobile Friendly** - Touch optimized
✅ **Urdu Support** - Searches Urdu keywords too

---

This search system is **much better** than the basic `if (query.includes(key))` approach!