document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const messageDiv = document.getElementById('message');

    if (username === '' || email === '' || password === '') {
        messageDiv.textContent = 'All fields are required.';
        messageDiv.style.color = 'red';
    } else if (!validateEmail(email)) {
        messageDiv.textContent = 'Please enter a valid email address.';
        messageDiv.style.color = 'red';
    } else if (password.length < 6) {
        messageDiv.textContent = 'Password must be at least 6 characters long.';
        messageDiv.style.color = 'red';
    } else {
        // Assuming sign-up is successful
        messageDiv.textContent = 'Sign up successful!';
        messageDiv.style.color = 'green';

        // Redirect to the main page after a short delay
        setTimeout(function() {
            window.location.href = 'index.html';
        }, 2000);
    }
});

function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}
