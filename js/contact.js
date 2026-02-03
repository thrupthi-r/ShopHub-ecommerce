// ===========================
// CONTACT FORM VALIDATION & SUBMISSION
// ===========================
function submitContactForm(event) {
    event.preventDefault();

    const form = document.getElementById('contactForm');
    const messageDiv = document.getElementById('formMessage');

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Reset previous validation
    messageDiv.classList.add('d-none');

    // Validate all fields
    if (!name) {
        showError('Please enter your name.');
        return;
    }

    if (!email || !emailRegex.test(email)) {
        showError('Please enter a valid email address.');
        return;
    }

    if (!subject) {
        showError('Please enter a subject.');
        return;
    }

    if (!message || message.length < 10) {
        showError('Please enter a message (at least 10 characters).');
        return;
    }

    // If validation passes
    showSuccess('Thank you for contacting us! We will get back to you soon.');
    form.reset();
}

// ===========================
// SHOW ERROR MESSAGE
// ===========================
function showError(message) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.className = 'alert alert-danger';
    messageDiv.textContent = message;
    messageDiv.classList.remove('d-none');
}

// ===========================
// SHOW SUCCESS MESSAGE
// ===========================
function showSuccess(message) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.className = 'alert alert-success';
    messageDiv.textContent = message;
    messageDiv.classList.remove('d-none');

    // Hide success message after 5 seconds
    setTimeout(() => {
        messageDiv.classList.add('d-none');
    }, 5000);
}
