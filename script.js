// ------------------------------
// Theme Toggle
// ------------------------------
const themeToggleBtn = document.getElementById('theme-toggle');
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if(document.body.classList.contains('dark-mode')) {
        themeToggleBtn.textContent = "Switch to Light Mode";
    } else {
        themeToggleBtn.textContent = "Switch to Dark Mode";
    }
});

// ------------------------------
// Counter Button Game
// ------------------------------
let count = 0;
const incrementBtn = document.getElementById('increment-btn');
const countDisplay = document.getElementById('count');

incrementBtn.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
});

// ------------------------------
// Collapsible FAQ
// ------------------------------
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(button => {
    button.addEventListener('click', () => {
        const answer = button.nextElementSibling;
        answer.classList.toggle('visible');
    });
});

// ------------------------------
// Form Validation
// ------------------------------
const form = document.getElementById('signup-form');

form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent default submission
    let isValid = true;

    // Name Validation
    const name = document.getElementById('name').value.trim();
    const nameError = document.getElementById('name-error');
    if(name.length < 3) {
        nameError.textContent = "Name must be at least 3 characters.";
        isValid = false;
    } else {
        nameError.textContent = "";
    }

    // Email Validation
    const email = document.getElementById('email').value.trim();
    const emailError = document.getElementById('email-error');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    } else {
        emailError.textContent = "";
    }

    // Password Validation
    const password = document.getElementById('password').value;
    const passwordError = document.getElementById('password-error');
    if(password.length < 6) {
        passwordError.textContent = "Password must be at least 6 characters.";
        isValid = false;
    } else {
        passwordError.textContent = "";
    }

    // Success Feedback
    const formSuccess = document.getElementById('form-success');
    if(isValid) {
        formSuccess.textContent = "Form submitted successfully!";
        formSuccess.style.color = "green";
        form.reset();
    } else {
        formSuccess.textContent = "";
    }
});
