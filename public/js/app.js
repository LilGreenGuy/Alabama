const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
const inputs = {
    email: document.getElementById('email'),
    emailVerified: document.getElementById('email-verified')
};
const button = document.getElementById('button');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    if (hamburger.classList.contains('active')) {
        navLinks.style.display = 'flex';
    }
    else {
        navLinks.style.display = 'none';
    }
});

button.addEventListener('click', () => {
    if (!inputs.email.value) {
        alert('Please enter your email!')
    } else if (inputs.email.value !== inputs.emailVerified.value) {
        alert('Your emails do not match!');
    }
})
