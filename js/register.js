document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("registerForm");

  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const fullName = document.getElementById("fullName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    if (validateForm(fullName, email, password, confirmPassword)) {
      simulateRegistration(fullName, email, password);
    }
  });
});

function validateForm(fullName, email, password, confirmPassword) {
  // Remove any existing error messages
  removeErrorMessages();

  let isValid = true;

  // Validate full name
  if (fullName.length < 2) {
    showError("Please enter a valid full name");
    isValid = false;
  }

  // Validate email
  if (!email.includes("@") || !email.includes(".")) {
    showError("Please enter a valid email address");
    isValid = false;
  }

  // Validate password
  if (password.length < 6) {
    showError("Password must be at least 6 characters long");
    isValid = false;
  }

  // Validate password confirmation
  if (password !== confirmPassword) {
    showError("Passwords do not match");
    isValid = false;
  }

  return isValid;
}

function simulateRegistration(fullName, email, password) {
  showLoadingState();

  // Simulate API call delay
  setTimeout(() => {
    // In a real application, this would be handled by your backend
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userName", fullName);

    // Redirect to homepage
    window.location.href = "index.html";
  }, 1500);
}

function showLoadingState() {
  const registerButton = document.querySelector(".login-button");
  registerButton.textContent = "Creating Account...";
  registerButton.disabled = true;
}

function removeErrorMessages() {
  const existingErrors = document.querySelectorAll(".error-message");
  existingErrors.forEach((error) => error.remove());
}

function showError(message) {
  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.style.color = "red";
  errorDiv.style.marginTop = "1rem";
  errorDiv.style.textAlign = "center";
  errorDiv.textContent = message;

  const loginBox = document.querySelector(".login-box");
  loginBox.insertBefore(errorDiv, document.querySelector(".form-footer"));
}
