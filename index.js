document.getElementById('dob').max = new Date().toISOString().split('T')[0];

function calculateAge() {
    const dobInput = document.getElementById('dob').value;
    const errorElement = document.getElementById('error');
    const resultElement = document.getElementById('result');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
    if (!dobInput) {
        errorElement.textContent = 'Please select your date of birth.';
        errorElement.classList.add('show');
        resultElement.classList.remove('show');
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();
    if (dob > today) {
        errorElement.textContent = 'Date of birth cannot be in the future.';
        errorElement.classList.add('show');
        resultElement.classList.remove('show');
        return;
    }
    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();
    if (days < 0) {
        months--;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }
    const tmths = years * 12 + months;
    const timeDiff = today - dob;
    const tdays = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
    const tweeks = Math.floor(tdays / 7);
    const thrs = Math.floor(timeDiff / (1000 * 60 * 60));
    let nextbday = new Date(today.getFullYear(), dob.getMonth(), dob.getDate());
    if (nextbday < today) {
        nextbday.setFullYear(today.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.ceil((nextbday - today) / (1000 * 60 * 60 * 24));
    document.getElementById('yrs').textContent = years;
    document.getElementById('mths').textContent = months;
    document.getElementById('days').textContent = days;
    document.getElementById('tmths').textContent = tmths.toLocaleString();
    document.getElementById('tweeks').textContent = tweeks.toLocaleString();
    document.getElementById('tdays').textContent = tdays.toLocaleString();
    document.getElementById('thrs').textContent = thrs.toLocaleString();
    document.getElementById('nextbday').textContent = `${daysUntilBirthday} days (${nextbday.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })})`;

    resultElement.classList.add('show');
}
document.getElementById('dob').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        calculateAge();
    }
});