const nameError = document.getElementById('name-error');
const phoneError = document.getElementById('phone-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const submitError = document.getElementById('submit-error');

function validateName() {
    const name = document.getElementById('contact-name').value.trim();

    if (name.length === 0) {
        nameError.innerHTML = 'Name is required';
        return false;
    }
    if (!/^[A-Za-z\s\.\'-]+$/.test(name)) {
        nameError.innerHTML = 'Please enter a valid name';
        return false;
    }
    nameError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validatePhone() {
    const phone = document.getElementById('contact-phone').value.trim();

    if (phone.length === 0) {
        phoneError.innerHTML = 'Phone number is required';
        return false;
    }
    const cleanPhone = phone.replace(/[\s-]/g, '');
    if (!/^\d{10}$/.test(cleanPhone)) {
        phoneError.innerHTML = 'Enter a valid 10-digit phone number';
        return false;
    }
    phoneError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validateEmail() {
    const email = document.getElementById('contact-email').value.trim();

    if (email.length === 0) {
        emailError.innerHTML = 'Email is required';
        return false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.innerHTML = 'Please enter a valid email';
        return false;
    }
    emailError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validateMessage() {
    const message = document.getElementById('contact-message').value;
    const required = 30;
    const left = required - message.length;

    if (left > 0) {
        messageError.innerHTML = `${left} more character${left > 1 ? 's' : ''} required`;
        return false;
    }
    messageError.innerHTML = '<i class="fas fa-check-circle"></i>';
    return true;
}

function validateForm() {
    if (!validateName() || !validatePhone() || !validateEmail() || !validateMessage()) {
        submitError.style.display = 'block';
        submitError.innerHTML = '⚠️ Please fix the errors above';
        setTimeout(() => {
            submitError.style.display = 'none';
        }, 3000);
        return false;
    }

    submitError.style.display = 'block';
    submitError.style.color = '#4caf50';
    submitError.style.background = 'rgba(255,255,255,0.9)';
    submitError.innerHTML = '✅ Form submitted successfully!';
    setTimeout(() => {
        submitError.style.display = 'none';
        document.getElementById('contactForm').reset();
        nameError.innerHTML = 'Name is required';
        phoneError.innerHTML = 'Phone number is required';
        emailError.innerHTML = 'Email is required';
        messageError.innerHTML = 'message is required';
    }, 3000);

    return true;
}