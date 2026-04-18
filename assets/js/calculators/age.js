// Age Calculator Logic

document.getElementById('ageForm').addEventListener('submit', function(e) {
    e.preventDefault();
    calculateAge();
});

function calculateAge() {
    // Get birth date
    const birthDay = parseInt(document.getElementById('birthDay').value);
    const birthMonth = parseInt(document.getElementById('birthMonth').value);
    const birthYear = parseInt(document.getElementById('birthYear').value);

    // Get current date
    const currentDay = parseInt(document.getElementById('currentDay').value);
    const currentMonth = parseInt(document.getElementById('currentMonth').value);
    const currentYear = parseInt(document.getElementById('currentYear').value);

    // Validate inputs
    if (!validateDate(birthDay, birthMonth, birthYear)) {
        showNotification('Please enter a valid birth date', 'error');
        return;
    }

    if (!validateDate(currentDay, currentMonth, currentYear)) {
        showNotification('Please enter a valid current date', 'error');
        return;
    }

    const birthDate = new Date(birthYear, birthMonth - 1, birthDay);
    const currentDate = new Date(currentYear, currentMonth - 1, currentDay);

    // Check if birth date is in future
    if (birthDate > currentDate) {
        showNotification('Birth date cannot be in the future', 'error');
        return;
    }

    // Calculate age
    let years = currentYear - birthYear;
    let months = currentMonth - birthMonth;
    let days = currentDay - birthDay;

    // Adjust for negative days
    if (days < 0) {
        months--;
        const prevMonth = new Date(currentYear, currentMonth - 1, 0);
        days += prevMonth.getDate();
    }

    // Adjust for negative months
    if (months < 0) {
        years--;
        months += 12;
    }

    // Calculate totals
    const totalDays = Math.floor((currentDate - birthDate) / (1000 * 60 * 60 * 24));
    const totalMonths = years * 12 + months;
    const totalWeeks = Math.floor(totalDays / 7);
    const totalHours = totalDays * 24;

    // Calculate next birthday
    let nextBirthday = new Date(currentYear, birthMonth - 1, birthDay);
    if (nextBirthday < currentDate) {
        nextBirthday = new Date(currentYear + 1, birthMonth - 1, birthDay);
    }
    const daysUntilBirthday = Math.floor((nextBirthday - currentDate) / (1000 * 60 * 60 * 24));

    // Display results
    document.getElementById('mainAge').textContent = `${years} Year${years !== 1 ? 's' : ''}`;
    document.getElementById('subAge').textContent = `${months} Month${months !== 1 ? 's' : ''}, ${days} Day${days !== 1 ? 's' : ''}`;

    document.getElementById('totalMonths').textContent = formatNumber(totalMonths, 0);
    document.getElementById('totalWeeks').textContent = formatNumber(totalWeeks, 0);
    document.getElementById('totalDays').textContent = formatNumber(totalDays, 0);
    document.getElementById('totalHours').textContent = formatNumber(totalHours, 0);

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                        'July', 'August', 'September', 'October', 'November', 'December'];
    document.getElementById('birthdayInfo').textContent =
        `${nextBirthday.getDate()} ${monthNames[nextBirthday.getMonth()]} ${nextBirthday.getFullYear()} (${daysUntilBirthday} days)`;

    document.getElementById('results').style.display = 'block';

    // Save to history
    saveCalculation('age', {
        birthDate: `${birthDay}/${birthMonth}/${birthYear}`,
        currentDate: `${currentDay}/${currentMonth}/${currentYear}`,
        years: years,
        months: months,
        days: days,
        totalDays: totalDays
    });

    // Scroll to results
    document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function validateDate(day, month, year) {
    if (!day || !month || !year) return false;
    if (day < 1 || day > 31) return false;
    if (month < 1 || month > 12) return false;
    if (year < 1900 || year > 2100) return false;

    // Check valid day for month
    const daysInMonth = new Date(year, month, 0).getDate();
    if (day > daysInMonth) return false;

    return true;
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
