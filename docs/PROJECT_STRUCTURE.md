# Project Structure - Calculator Hub

## Phase 1: HTML/CSS/JavaScript Structure

```
website-builder/
├── index.html                      # Homepage
├── assets/
│   ├── css/
│   │   ├── main.css               # Main stylesheet
│   │   ├── calculator.css         # Calculator-specific styles
│   │   ├── dark-mode.css          # Dark mode styles
│   │   └── responsive.css         # Media queries
│   ├── js/
│   │   ├── main.js                # Core functionality
│   │   ├── theme.js               # Dark mode toggle
│   │   ├── history.js             # Calculation history
│   │   └── calculators/
│   │       ├── basic.js           # Basic calculator logic
│   │       ├── scientific.js      # Scientific calculator
│   │       ├── interest.js        # Interest calculator
│   │       ├── emi.js             # EMI calculator
│   │       ├── tax.js             # Tax calculator
│   │       ├── markup.js          # Markup calculator
│   │       ├── profit.js          # Profit margin calculator
│   │       ├── currency.js        # Currency converter
│   │       ├── length.js          # Length converter
│   │       ├── weight.js          # Weight converter
│   │       ├── temperature.js     # Temperature converter
│   │       ├── time.js            # Time converter
│   │       ├── percentage.js      # Percentage calculator
│   │       ├── age.js             # Age calculator
│   │       ├── bmi.js             # BMI calculator
│   │       ├── gpa.js             # GPA calculator
│   │       └── speed.js           # Speed calculator
│   ├── images/
│   │   ├── logo.svg
│   │   ├── icons/                 # Calculator icons
│   │   └── og-image.jpg           # Social sharing image
│   └── fonts/                     # Web fonts (if needed)
├── calculators/
│   ├── basic-calculator.html
│   ├── scientific-calculator.html
│   ├── interest-calculator.html
│   ├── emi-calculator.html
│   ├── tax-calculator.html
│   ├── markup-calculator.html
│   ├── profit-margin-calculator.html
│   ├── currency-converter.html
│   ├── length-converter.html
│   ├── weight-converter.html
│   ├── temperature-converter.html
│   ├── time-converter.html
│   ├── percentage-calculator.html
│   ├── age-calculator.html
│   ├── bmi-calculator.html
│   ├── gpa-calculator.html
│   └── speed-calculator.html
├── about.html
├── contact.html
├── privacy-policy.html
├── terms-of-service.html
├── sitemap.xml
└── robots.txt
```

---

## Phase 2: Next.js Structure (Future Migration)

```
calculator-hub/
├── public/
│   ├── favicon.ico
│   ├── logo.svg
│   ├── images/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Homepage
│   │   ├── globals.css            # Global styles
│   │   ├── calculators/
│   │   │   ├── basic/
│   │   │   │   └── page.tsx
│   │   │   ├── scientific/
│   │   │   │   └── page.tsx
│   │   │   ├── interest/
│   │   │   │   └── page.tsx
│   │   │   ├── emi/
│   │   │   │   └── page.tsx
│   │   │   ├── tax/
│   │   │   │   └── page.tsx
│   │   │   ├── markup/
│   │   │   │   └── page.tsx
│   │   │   ├── profit-margin/
│   │   │   │   └── page.tsx
│   │   │   ├── currency/
│   │   │   │   └── page.tsx
│   │   │   ├── length/
│   │   │   │   └── page.tsx
│   │   │   ├── weight/
│   │   │   │   └── page.tsx
│   │   │   ├── temperature/
│   │   │   │   └── page.tsx
│   │   │   ├── time/
│   │   │   │   └── page.tsx
│   │   │   ├── percentage/
│   │   │   │   └── page.tsx
│   │   │   ├── age/
│   │   │   │   └── page.tsx
│   │   │   ├── bmi/
│   │   │   │   └── page.tsx
│   │   │   ├── gpa/
│   │   │   │   └── page.tsx
│   │   │   └── speed/
│   │   │       └── page.tsx
│   │   ├── about/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── privacy-policy/
│   │   │   └── page.tsx
│   │   ├── terms/
│   │   │   └── page.tsx
│   │   └── api/
│   │       └── currency/
│   │           └── route.ts       # Currency API endpoint
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── Sidebar.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── calculators/
│   │   │   ├── BasicCalculator.tsx
│   │   │   ├── ScientificCalculator.tsx
│   │   │   ├── InterestCalculator.tsx
│   │   │   ├── EMICalculator.tsx
│   │   │   ├── TaxCalculator.tsx
│   │   │   ├── MarkupCalculator.tsx
│   │   │   ├── ProfitMarginCalculator.tsx
│   │   │   ├── CurrencyConverter.tsx
│   │   │   ├── LengthConverter.tsx
│   │   │   ├── WeightConverter.tsx
│   │   │   ├── TemperatureConverter.tsx
│   │   │   ├── TimeConverter.tsx
│   │   │   ├── PercentageCalculator.tsx
│   │   │   ├── AgeCalculator.tsx
│   │   │   ├── BMICalculator.tsx
│   │   │   ├── GPACalculator.tsx
│   │   │   └── SpeedCalculator.tsx
│   │   ├── shared/
│   │   │   ├── CalculatorLayout.tsx
│   │   │   ├── ResultDisplay.tsx
│   │   │   ├── HistoryPanel.tsx
│   │   │   ├── ShareButton.tsx
│   │   │   ├── CopyButton.tsx
│   │   │   └── FormulaDisplay.tsx
│   │   └── home/
│   │       ├── Hero.tsx
│   │       ├── FeaturedCalculators.tsx
│   │       ├── Categories.tsx
│   │       └── SearchBar.tsx
│   ├── lib/
│   │   ├── calculations/
│   │   │   ├── finance.ts         # Finance calculation functions
│   │   │   ├── conversions.ts     # Conversion functions
│   │   │   ├── scientific.ts      # Scientific calculations
│   │   │   └── utils.ts           # Helper functions
│   │   ├── constants.ts           # Constants & config
│   │   ├── validators.ts          # Input validation
│   │   └── formatters.ts          # Number/date formatters
│   ├── hooks/
│   │   ├── useCalculator.ts       # Calculator state management
│   │   ├── useHistory.ts          # History management
│   │   ├── useTheme.ts            # Theme management
│   │   └── useCurrency.ts         # Currency API hook
│   ├── store/
│   │   ├── calculatorStore.ts     # Zustand store
│   │   └── themeStore.ts          # Theme store
│   ├── types/
│   │   ├── calculator.ts          # Calculator types
│   │   ├── conversion.ts          # Conversion types
│   │   └── index.ts               # Export all types
│   └── utils/
│       ├── seo.ts                 # SEO helpers
│       ├── analytics.ts           # Analytics tracking
│       └── storage.ts             # LocalStorage helpers
├── .env.local                     # Environment variables
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

---

## Key Files Description

### HTML Version

#### `index.html`
- Homepage with hero section
- Featured calculators grid
- Categories navigation
- Search functionality
- Footer with links

#### `assets/css/main.css`
- CSS variables for theming
- Base styles
- Typography
- Layout utilities
- Component styles

#### `assets/js/main.js`
- DOM manipulation
- Event listeners
- Search functionality
- Navigation
- Copy/Share features

#### Individual Calculator Pages
Each calculator page includes:
- Calculator interface
- Educational content section
- Formula display
- Examples
- FAQs
- Related calculators

### Next.js Version

#### `src/app/layout.tsx`
```typescript
// Root layout with metadata, fonts, providers
export const metadata = {
  title: 'Calculator Hub - Free Online Calculators',
  description: 'Comprehensive collection of calculators...',
}
```

#### `src/components/calculators/[CalculatorName].tsx`
- Reusable calculator component
- Props for configuration
- State management
- Validation
- Result display

#### `src/lib/calculations/`
- Pure functions for calculations
- Well-tested logic
- Type-safe
- Reusable across components

---

## Configuration Files

### `package.json` (Next.js)
```json
{
  "name": "calculator-hub",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "zustand": "^4.5.0"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "typescript": "^5",
    "tailwindcss": "^3.4.0",
    "autoprefixer": "^10",
    "postcss": "^8"
  }
}
```

### `next.config.js`
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // For static export
  images: {
    unoptimized: true
  }
}

module.exports = nextConfig
```

### `.env.local`
```
NEXT_PUBLIC_CURRENCY_API_KEY=your_api_key
NEXT_PUBLIC_GA_ID=your_ga_id
```

### `robots.txt`
```
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

### `sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://yourdomain.com/calculators/basic-calculator</loc>
    <priority>0.8</priority>
  </url>
  <!-- Add all calculator pages -->
</urlset>
```

---

## Git Structure

```
.gitignore content:
node_modules/
.next/
out/
.env.local
.DS_Store
*.log
.vercel
```

---

## Deployment Structure (Vercel)

```
vercel.json (optional):
{
  "buildCommand": "npm run build",
  "outputDirectory": "out",
  "cleanUrls": true,
  "trailingSlash": false
}
```

---

## Development Workflow

1. **Local Development**
   - Clone repository
   - Install dependencies: `npm install`
   - Run dev server: `npm run dev`
   - Access at: `http://localhost:3000`

2. **Testing**
   - Manual testing on different devices
   - Browser compatibility check
   - Performance testing (Lighthouse)

3. **Deployment**
   - Push to GitHub
   - Vercel auto-deploys
   - Check preview URL
   - Merge to main for production

---

## Naming Conventions

### Files
- Components: PascalCase (e.g., `BasicCalculator.tsx`)
- Utilities: camelCase (e.g., `formatNumber.ts`)
- Pages: kebab-case (e.g., `interest-calculator.html`)

### CSS Classes
- BEM methodology: `.calculator__button--primary`
- Or Tailwind utility classes

### JavaScript/TypeScript
- Variables: camelCase
- Constants: UPPER_SNAKE_CASE
- Functions: camelCase
- Classes/Components: PascalCase

---

This structure provides a clear roadmap for both initial development and future scaling.