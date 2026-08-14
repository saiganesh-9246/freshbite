/*=========================================
        LOGIN PAGE
=========================================*/

// Show / Hide Password

const password = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

togglePassword.addEventListener("click", () => {

    const type =
        password.getAttribute("type") === "password"
            ? "text"
            : "password";

    password.setAttribute("type", type);

    togglePassword.classList.toggle("fa-eye");
    togglePassword.classList.toggle("fa-eye-slash");

});


// Login Form

const loginForm = document.querySelector(".login-card");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const email = document.querySelector('input[type="email"]').value.trim();
    const pass = password.value.trim();

    // Validation

    if (email === "" || pass === "") {

        alert("Please fill all fields.");

        return;
    }

    if (pass.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }

    // Loading

    const btn = loginForm.querySelector('button[type="submit"]');

    btn.innerHTML = "Logging in...";

    btn.disabled = true;

    // Fake Login

    setTimeout(() => {

        localStorage.setItem("userLoggedIn", "true");
        localStorage.setItem("userEmail", email);

        alert("Login Successful 🎉");

        window.location.href = "index.html";

    }, 1500);

});