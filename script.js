const form = document.getElementById('form');

// Inputs
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmPassword = document.getElementById('confirmPassword');
const gender = document.getElementById('gender');
const country = document.getElementById('country');
const homeAddress = document.getElementById('homeAddress');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    checkInputs();
});

function checkInputs() {
    // Get values
    const firstNameValue = firstName.value.trim();
    const lastNameValue = lastName.value.trim();
    const usernameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();
    const confirmPasswordValue = confirmPassword.value.trim();
    const genderValue = gender.value;
    const countryValue = country.value;
    const addressValue = homeAddress.value.trim();

    // --- 1. FIRST NAME (Letters Only) ---
    if(firstNameValue === '') {
        setError(firstName, 'First name is required');
    } else if (!isLettersOnly(firstNameValue)) {
        setError(firstName, 'First name must contain only letters');
    } else {
        setSuccess(firstName);
    }

    // --- 2. LAST NAME (Letters Only) ---
    if(lastNameValue === '') {
        setError(lastName, 'Last name is required');
    } else if (!isLettersOnly(lastNameValue)) {
        setError(lastName, 'Last name must contain only letters');
    } else {
        setSuccess(lastName);
    }

    // --- 3. USERNAME ---
    if(usernameValue === '') {
        setError(username, 'Username is required');
    } else {
        setSuccess(username);
    }

    // --- 4. EMAIL ---
    if(emailValue === '') {
        setError(email, 'Email is required');
    } else if (!isEmail(emailValue)) {
        setError(email, 'Email is not valid');
    } else {
        setSuccess(email);
    }

    // --- 5. GENDER & COUNTRY ---
    if(genderValue === '') {
        setError(gender, 'Select a gender');
    } else {
        setSuccess(gender);
    }
    
    if(countryValue === '') {
        setError(country, 'Select a country');
    } else {
        setSuccess(country);
    }

    // --- 6. HOME ADDRESS ---
    if(addressValue === '') {
        setError(homeAddress, 'Address is required');
    } else {
        setSuccess(homeAddress);
    }

    // --- 7. PASSWORD ---
    if(passwordValue === '') {
        setError(password, 'Password is required');
    } else if(passwordValue.length < 6) {
        setError(password, 'Password must be at least 6 chars');
    } else {
        setSuccess(password);
    }

    // --- 8. CONFIRM PASSWORD ---
    if(confirmPasswordValue === '') {
        setError(confirmPassword, 'Please confirm your password');
    } else if(passwordValue !== confirmPasswordValue) {
        setError(confirmPassword, 'Passwords do not match');
    } else {
        setSuccess(confirmPassword);
    }
}

// --- UTILITY FUNCTIONS FOR BOOTSTRAP ---

function setError(input, message) {
    // Add Bootstrap's invalid class
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    
    // Find the next sibling with class 'invalid-feedback'
    // Since we are using input-groups, the feedback div is siblings with the input
    const parent = input.parentElement;
    const feedback = parent.querySelector('.invalid-feedback') || input.nextElementSibling;
    
    if (feedback) {
        feedback.innerText = message;
    }
}

function setSuccess(input) {
    input.classList.add('is-valid');
    input.classList.remove('is-invalid');
}

function isLettersOnly(text) {
    return /^[A-Za-z]+$/.test(text);
}

function isEmail(email) {
    return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
}