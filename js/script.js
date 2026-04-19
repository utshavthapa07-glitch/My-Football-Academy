// Feature 1: Form Validation with User Feedback
function validateForm() {
    let nameInput = document.getElementById('name');
    let emailInput = document.getElementById('email');
    let errorMessage = document.getElementById('error');

    // Check if elements exist
    if (!nameInput || !emailInput || !errorMessage) {
        console.log('Form elements not found');
        return false;
    }

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();

    // Check empty fields
    if (name === '' || email === '') {
        errorMessage.innerText = 'Please fill in all fields.';
        errorMessage.style.color = '#ffeb3b';
        return false;
    }

    // Simple email check (contains @ and .)
    if (!email.includes('@') || !email.includes('.')) {
        errorMessage.innerText = 'Please enter a valid email address.';
        errorMessage.style.color = '#ffeb3b';
        return false;
    }

    // Success
    errorMessage.innerText = 'Successfully registered! Welcome to the academy.';
    errorMessage.style.color = '#a5d6a5';
    
    return false; // Prevent page reload for demo
}

// Feature 2: Dynamic Content Update (Show/Hide)
function toggleInfo() {
    let infoDiv = document.getElementById('extraInfo');
    
    if (infoDiv.style.display === 'none') {
        infoDiv.style.display = 'block';
    } else {
        infoDiv.style.display = 'none';
    }
}

// Feature 3: Interactive Navigation Highlight (Bonus Simple Feature)
// Highlights current page in navigation
document.addEventListener('DOMContentLoaded', function() {
    let currentPage = window.location.pathname.split('/').pop() || 'index.html';
    let navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(function(link) {
        let href = link.getAttribute('href');
        if (href === currentPage) {
            link.style.borderBottom = '2px solid #ffeb3b';
        }
    });
});