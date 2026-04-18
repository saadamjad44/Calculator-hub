// BMI Calculator Logic

// Unit system change handler
document.getElementById('unitSystem').addEventListener('change', function() {
    const system = this.value;
    const weightLabel = document.getElementById('weightLabel');
    const heightLabel = document.getElementById('heightLabel');
    const weightInput = document.getElementById('weight');
    const heightInput = document.getElementById('height');

    if (system === 'metric') {
        weightLabel.textContent = 'Weight (kg)';
        heightLabel.textContent = 'Height (cm)';
        weightInput.placeholder = 'e.g., 70';
        heightInput.placeholder = 'e.g., 170';
    } else {
        weightLabel.textContent = 'Weight (lbs)';
        heightLabel.textContent = 'Height (inches)';
        weightInput.placeholder = 'e.g., 154';
        heightInput.placeholder = 'e.g., 67';
    }

    // Clear inputs
    weightInput.value = '';
    heightInput.value = '';

    // Hide results
    document.getElementById('results').style.display = 'none';
});

document.getElementById('bmiForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateBMI();
});

function calculateBMI() {
    const system = document.getElementById('unitSystem').value;
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    // Validate inputs
    if (!validateNumber(weight) || !validateNumber(height)) {
        showNotification('Please enter valid numbers', 'error');
        return;
    }

    if (weight <= 0 || height <= 0) {
        showNotification('Please enter positive values', 'error');
        return;
    }

    let bmi;
    let idealWeightMin, idealWeightMax;

    if (system === 'metric') {
        // BMI = weight (kg) / [height (m)]²
        const heightInMeters = height / 100;
        bmi = weight / (heightInMeters * heightInMeters);

        // Ideal weight range (BMI 18.5-24.9)
        idealWeightMin = 18.5 * heightInMeters * heightInMeters;
        idealWeightMax = 24.9 * heightInMeters * heightInMeters;
    } else {
        // BMI = [weight (lbs) / height (in)²] × 703
        bmi = (weight / (height * height)) * 703;

        // Ideal weight range
        idealWeightMin = (18.5 * height * height) / 703;
        idealWeightMax = (24.9 * height * height) / 703;
    }

    // Determine category
    let category, weightStatus, healthRisk, rangeClass;

    if (bmi < 18.5) {
        category = 'Underweight';
        weightStatus = 'Below Normal';
        healthRisk = 'Malnutrition, Low Immunity';
        rangeClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal Weight';
        weightStatus = 'Healthy';
        healthRisk = 'Low Risk';
        rangeClass = 'normal';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        weightStatus = 'Above Normal';
        healthRisk = 'Increased Risk';
        rangeClass = 'overweight';
    } else {
        category = 'Obese';
        weightStatus = 'High';
        healthRisk = 'High Risk';
        rangeClass = 'obese';
    }

    // Display results
    document.getElementById('bmiValue').textContent = bmi.toFixed(1);
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('weightStatus').textContent = weightStatus;
    document.getElementById('healthRisk').textContent = healthRisk;

    const unit = system === 'metric' ? 'kg' : 'lbs';
    document.getElementById('idealWeight').textContent =
        `${idealWeightMin.toFixed(1)} - ${idealWeightMax.toFixed(1)} ${unit}`;

    // Highlight active range
    document.querySelectorAll('.bmi-range').forEach(range => {
        range.classList.remove('active');
    });
    document.querySelector(`.bmi-range[data-range="${rangeClass}"]`).classList.add('active');

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('bmi', {
        system: system,
        weight: weight,
        height: height,
        bmi: bmi,
        category: category,
        healthRisk: healthRisk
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
