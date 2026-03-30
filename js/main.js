const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const passwordInput = document.getElementById('password');
const successMessage = document.getElementById('successMessage');
const strengthDiv = document.getElementById('strength');

function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
  input.style.borderColor = 'red';
}

function showSuccess(input) {
  const error = input.nextElementSibling;
  error.textContent = '';
  input.style.borderColor = 'green';
}

function checkName() {
  const nameValue = nameInput.value.trim();
  if (nameValue === '') {
    showError(nameInput, 'Name is required');
    return false;
  } else if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
    showError(nameInput, 'Name can only contain letters');
    return false;
  } else {
    showSuccess(nameInput);
    return true;
  }
}

function checkEmail() {
  const emailValue = emailInput.value.trim();
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailValue === '') {
    showError(emailInput, 'Email is required');
    return false;
  } else if (!regex.test(emailValue)) {
    showError(emailInput, 'Email is not valid');
    return false;
  } else {
    showSuccess(emailInput);
    return true;
  }
}

function checkPhone() {
  const phoneValue = phoneInput.value.trim();
  if (phoneValue === '') {
    showError(phoneInput, 'Phone is required');
    return false;
  } else if (!/^\d{11}$/.test(phoneValue)) {
    showError(phoneInput, 'Phone must be 11 digits');
    return false;
  } else {
    showSuccess(phoneInput);
    return true;
  }
}

function checkPassword() {
  const pwd = passwordInput.value.trim();
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;

  if (pwd === '') {
    showError(passwordInput, 'Password is required');
    strengthDiv.textContent = '';
    return false;
  } else if (!regex.test(pwd)) {
    showError(passwordInput, 'Weak password');
    strengthDiv.textContent = 'Password must contain uppercase, lowercase, number & special char';
    return false;
  } else {
    showSuccess(passwordInput);
    strengthDiv.textContent = 'Strong password ✔';
    strengthDiv.style.color = 'green';
    return true;
  }
}

// Real-time validation
nameInput.addEventListener('blur', checkName);
emailInput.addEventListener('blur', checkEmail);
phoneInput.addEventListener('blur', checkPhone);
passwordInput.addEventListener('blur', checkPassword);

passwordInput.addEventListener('input', checkPassword);

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const validName = checkName();
  const validEmail = checkEmail();
  const validPhone = checkPhone();
  const validPassword = checkPassword();

  if (validName && validEmail && validPhone && validPassword) {
    successMessage.textContent = 'Form submitted successfully! 🚀';
    form.reset();
    strengthDiv.textContent = '';
    document.querySelectorAll('input').forEach(input => input.style.borderColor = '#ccc');
  } else {
    successMessage.textContent = '';
  }
});