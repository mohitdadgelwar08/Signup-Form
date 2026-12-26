
const form = document.getElementById("signupForm");

const email = document.getElementById("email");
const password = document.getElementById("password");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear previous messages
    emailError.textContent = "";
    passwordError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Email Validation
    const emailValue = email.value.trim();

    if (
        emailValue.length <= 3 ||
        !emailValue.includes("@") ||
        !emailValue.includes(".")
    ) {
        emailError.textContent =
            "Make sure email is more than 3 characters and has @ and a .";

        isValid = false;
    }

    // Password Validation
    if (password.value.length <= 8) {
        passwordError.textContent =
            "Make sure password is more than 8 characters.";

        isValid = false;
    }

    // Success Message
    if (isValid) {
        successMessage.textContent = "All good to go!";
    }
});
