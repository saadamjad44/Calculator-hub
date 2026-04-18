// GPA Calculator Logic

let courseCount = 0;

// Grade values (4.0 scale)
const gradeValues = {
    'A': 4.0,
    'A-': 3.7,
    'B+': 3.3,
    'B': 3.0,
    'B-': 2.7,
    'C+': 2.3,
    'C': 2.0,
    'C-': 1.7,
    'D': 1.0,
    'F': 0.0
};

// Add initial courses
document.addEventListener('DOMContentLoaded', function() {
    addCourse();
    addCourse();
    addCourse();
});

function addCourse() {
    courseCount++;
    const container = document.getElementById('coursesContainer');

    const courseRow = document.createElement('div');
    courseRow.className = 'course-row';
    courseRow.id = `course-${courseCount}`;

    courseRow.innerHTML = `
        <input type="text" placeholder="Course Name" class="course-name">
        <input type="number" placeholder="Credits" min="1" max="6" step="1" class="course-credits" required>
        <select class="course-grade" required>
            <option value="">Grade</option>
            <option value="A">A (4.0)</option>
            <option value="A-">A- (3.7)</option>
            <option value="B+">B+ (3.3)</option>
            <option value="B">B (3.0)</option>
            <option value="B-">B- (2.7)</option>
            <option value="C+">C+ (2.3)</option>
            <option value="C">C (2.0)</option>
            <option value="C-">C- (1.7)</option>
            <option value="D">D (1.0)</option>
            <option value="F">F (0.0)</option>
        </select>
        <button type="button" class="btn-remove" onclick="removeCourse(${courseCount})">×</button>
    `;

    container.appendChild(courseRow);

    // Add keyboard to credits input
    const creditsInput = courseRow.querySelector('.course-credits');
    if (creditsInput) {
        addKeyboard(creditsInput.id || `credits-${courseCount}`, 'numeric');
        creditsInput.id = `credits-${courseCount}`;
    }
}

function removeCourse(id) {
    const courseRow = document.getElementById(`course-${id}`);
    if (courseRow) {
        courseRow.remove();
    }
}

document.getElementById('gpaForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateGPA();
});

function calculateGPA() {
    const courses = document.querySelectorAll('.course-row');

    if (courses.length === 0) {
        showNotification('Please add at least one course', 'error');
        return;
    }

    let totalCredits = 0;
    let totalPoints = 0;
    let validCourses = 0;

    courses.forEach(course => {
        const credits = parseFloat(course.querySelector('.course-credits').value);
        const grade = course.querySelector('.course-grade').value;

        if (credits && grade) {
            const gradeValue = gradeValues[grade];
            const points = credits * gradeValue;

            totalCredits += credits;
            totalPoints += points;
            validCourses++;
        }
    });

    if (validCourses === 0) {
        showNotification('Please enter credits and grades for at least one course', 'error');
        return;
    }

    const gpa = totalPoints / totalCredits;

    // Determine performance
    let performance = '';
    if (gpa >= 3.7) {
        performance = 'Excellent (Dean\'s List)';
    } else if (gpa >= 3.3) {
        performance = 'Very Good (Honors)';
    } else if (gpa >= 3.0) {
        performance = 'Good';
    } else if (gpa >= 2.5) {
        performance = 'Average';
    } else if (gpa >= 2.0) {
        performance = 'Below Average';
    } else {
        performance = 'Poor (Academic Probation)';
    }

    // Display results
    document.getElementById('gpaResult').textContent = gpa.toFixed(2);
    document.getElementById('totalCredits').textContent = totalCredits.toFixed(0);
    document.getElementById('totalPoints').textContent = totalPoints.toFixed(2);
    document.getElementById('performance').textContent = performance;

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('gpa', {
        courses: validCourses,
        credits: totalCredits,
        points: totalPoints,
        gpa: gpa,
        performance: performance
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