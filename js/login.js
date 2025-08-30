document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Here you would typically make an API call to your backend
    // For demo purposes, we'll just simulate a login
    if (email && password) {
      // Simulate API call
      simulateLogin(email, password);
    }
  });
});

function simulateLogin(email, password) {
  // Simulate API delay
  showLoadingState();

  setTimeout(() => {
    // In a real application, this would be handled by your backend
    if (email.includes("@") && password.length >= 6) {
      // Successful login
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", email);
      window.location.href = "index.html";
    } else {
      // Failed login
      showError("Invalid email or password");
    }
    hideLoadingState();
  }, 1000);
}

function showLoadingState() {
  const loginButton = document.querySelector(".login-button");
  loginButton.textContent = "Logging in...";
  loginButton.disabled = true;
}

function hideLoadingState() {
  const loginButton = document.querySelector(".login-button");
  loginButton.textContent = "Login";
  loginButton.disabled = false;
}

function showError(message) {
  // Remove any existing error messages
  const existingError = document.querySelector(".error-message");
  if (existingError) {
    existingError.remove();
  }

  // Create and show new error message
  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.style.color = "red";
  errorDiv.style.marginTop = "1rem";
  errorDiv.style.textAlign = "center";
  errorDiv.textContent = message;

  const loginBox = document.querySelector(".login-box");
  loginBox.insertBefore(errorDiv, document.querySelector(".form-footer"));
}
