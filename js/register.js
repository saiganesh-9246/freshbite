/*=========================================
        REGISTER PAGE
=========================================*/

// Password Show / Hide

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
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


/*=========================================
        PASSWORD STRENGTH
=========================================*/

const strengthBar = document.getElementById("strength-bar");
const strengthText = document.getElementById("strength-text");

password.addEventListener("input", checkStrength);

function checkStrength() {

    const value = password.value;

    let strength = 0;

    if (value.length >= 8) strength++;

    if (/[A-Z]/.test(value)) strength++;

    if (/[0-9]/.test(value)) strength++;

    if (/[!@#$%^&*]/.test(value)) strength++;

    switch (strength) {

        case 1:
            strengthBar.style.width = "25%";
            strengthBar.style.background = "red";
            strengthText.innerText = "Weak Password";
            break;

        case 2:
            strengthBar.style.width = "50%";
            strengthBar.style.background = "orange";
            strengthText.innerText = "Medium Password";
            break;

        case 3:
            strengthBar.style.width = "75%";
            strengthBar.style.background = "#2196F3";
            strengthText.innerText = "Strong Password";
            break;

        case 4:
            strengthBar.style.width = "100%";
            strengthBar.style.background = "#4CAF50";
            strengthText.innerText = "Very Strong Password";
            break;

        default:
            strengthBar.style.width = "0";
            strengthText.innerText = "";
    }

}


/*=========================================
        REGISTER FORM
=========================================*/

const registerForm = document.querySelector(".register-card");

registerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const email =
        document.getElementById("email").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const pass =
        password.value.trim();

    const confirm =
        confirmPassword.value.trim();

    const terms =
        document.getElementById("terms").checked;

    if (name === "" || email === "" || phone === "" || pass === "") {

        showToast("Please fill all fields.");

        return;

    }

    if (pass.length < 6) {

        showToast("Password must be at least 6 characters.");

        return;

    }

    if (pass !== confirm) {

        showToast("Passwords do not match.");

        return;

    }

    if (!terms) {

        showToast("Please accept Terms & Conditions.");

        return;

    }

    // Save User

    const user = {

        name,

        email,

        phone,

        password: pass

    };

    localStorage.setItem("freshbiteUser", JSON.stringify(user));

    showToast("Account Created Successfully 🎉");

    setTimeout(() => {

        window.location.href = "login.html";

    }, 2000);

});


/*=========================================
        TOAST
=========================================*/

function showToast(message) {

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");

    toastMessage.innerText = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2000);

}