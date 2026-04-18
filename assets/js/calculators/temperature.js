// Temperature Converter Logic

// Get input elements
const celsiusInput = document.getElementById('celsius');
const fahrenheitInput = document.getElementById('fahrenheit');
const kelvinInput = document.getElementById('kelvin');

// Get group elements for active state
const celsiusGroup = document.getElementById('celsiusGroup');
const fahrenheitGroup = document.getElementById('fahrenheitGroup');
const kelvinGroup = document.getElementById('kelvinGroup');

// Conversion functions
function celsiusToFahrenheit(c) {
    return (c * 9/5) + 32;
}

function celsiusToKelvin(c) {
    return c + 273.15;
}

function fahrenheitToCelsius(f) {
    return (f - 32) * 5/9;
}

function fahrenheitToKelvin(f) {
    return (f - 32) * 5/9 + 273.15;
}

function kelvinToCelsius(k) {
    return k - 273.15;
}

function kelvinToFahrenheit(k) {
    return (k - 273.15) * 9/5 + 32;
}

// Update all temperatures from Celsius
function updateFromCelsius() {
    const celsius = parseFloat(celsiusInput.value);

    if (isNaN(celsius)) {
        fahrenheitInput.value = '';
        kelvinInput.value = '';
        return;
    }

    fahrenheitInput.value = celsiusToFahrenheit(celsius).toFixed(2);
    kelvinInput.value = celsiusToKelvin(celsius).toFixed(2);

    saveCalculation('temperature', {
        celsius: celsius,
        fahrenheit: parseFloat(fahrenheitInput.value),
        kelvin: parseFloat(kelvinInput.value)
    });
}

// Update all temperatures from Fahrenheit
function updateFromFahrenheit() {
    const fahrenheit = parseFloat(fahrenheitInput.value);

    if (isNaN(fahrenheit)) {
        celsiusInput.value = '';
        kelvinInput.value = '';
        return;
    }

    celsiusInput.value = fahrenheitToCelsius(fahrenheit).toFixed(2);
    kelvinInput.value = fahrenheitToKelvin(fahrenheit).toFixed(2);

    saveCalculation('temperature', {
        celsius: parseFloat(celsiusInput.value),
        fahrenheit: fahrenheit,
        kelvin: parseFloat(kelvinInput.value)
    });
}

// Update all temperatures from Kelvin
function updateFromKelvin() {
    const kelvin = parseFloat(kelvinInput.value);

    if (isNaN(kelvin)) {
        celsiusInput.value = '';
        fahrenheitInput.value = '';
        return;
    }

    celsiusInput.value = kelvinToCelsius(kelvin).toFixed(2);
    fahrenheitInput.value = kelvinToFahrenheit(kelvin).toFixed(2);

    saveCalculation('temperature', {
        celsius: parseFloat(celsiusInput.value),
        fahrenheit: parseFloat(fahrenheitInput.value),
        kelvin: kelvin
    });
}

// Set temperature from quick buttons
function setTemp(value, unit) {
    if (unit === 'celsius') {
        celsiusInput.value = value;
        updateFromCelsius();
        setActiveGroup(celsiusGroup);
    } else if (unit === 'fahrenheit') {
        fahrenheitInput.value = value;
        updateFromFahrenheit();
        setActiveGroup(fahrenheitGroup);
    } else if (unit === 'kelvin') {
        kelvinInput.value = value;
        updateFromKelvin();
        setActiveGroup(kelvinGroup);
    }
}

// Set active group styling
function setActiveGroup(activeGroup) {
    celsiusGroup.classList.remove('active');
    fahrenheitGroup.classList.remove('active');
    kelvinGroup.classList.remove('active');
    activeGroup.classList.add('active');
}

// Add event listeners
celsiusInput.addEventListener('input', updateFromCelsius);
fahrenheitInput.addEventListener('input', updateFromFahrenheit);
kelvinInput.addEventListener('input', updateFromKelvin);

// Add focus listeners for active state
celsiusInput.addEventListener('focus', () => setActiveGroup(celsiusGroup));
fahrenheitInput.addEventListener('focus', () => setActiveGroup(fahrenheitGroup));
kelvinInput.addEventListener('focus', () => setActiveGroup(kelvinGroup));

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

// Initialize with default value
celsiusInput.value = 0;
updateFromCelsius();
