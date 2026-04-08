document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('bookingForm');
    const messageDiv = document.getElementById('formMessage');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        if (validateForm()) {
            messageDiv.innerHTML = '<p class="success">Booking submitted successfully! We will contact you soon.</p>';
            form.reset();
        }
    });

    function validateForm() {
        let isValid = true;
        messageDiv.innerHTML = '';

        // Name validation
        const name = document.getElementById('name').value.trim();
        if (name === '') {
            showError('Name is required.');
            isValid = false;
        }

        // Email validation
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            showError('Email is required.');
            isValid = false;
        } else if (!emailRegex.test(email)) {
            showError('Please enter a valid email address.');
            isValid = false;
        }

        // Phone validation
        const phone = document.getElementById('phone').value.trim();
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (phone === '') {
            showError('Phone number is required.');
            isValid = false;
        } else if (!phoneRegex.test(phone)) {
            showError('Please enter a valid phone number.');
            isValid = false;
        }

        // Date validation
        const date = document.getElementById('date').value;
        if (date === '') {
            showError('Preferred date is required.');
            isValid = false;
        } else {
            const selectedDate = new Date(date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                showError('Preferred date cannot be in the past.');
                isValid = false;
            }
        }

        // Time validation
        const time = document.getElementById('time').value;
        if (time === '') {
            showError('Preferred time is required.');
            isValid = false;
        }

        // Service validation
        const service = document.getElementById('service').value;
        if (service === '') {
            showError('Service type is required.');
            isValid = false;
        }

        // Terms validation
        const terms = document.getElementById('terms').checked;
        if (!terms) {
            showError('You must agree to the terms and conditions.');
            isValid = false;
        }

        return isValid;
    }

    function showError(message) {
        messageDiv.innerHTML += '<p class="error">' + message + '</p>';
    }
});