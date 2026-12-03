import { showErrors, clearErrors, alertError } from "./ui.js";
import { login } from "./api.js";

const loginForm = document.getElementById("login-form");
const successMessage = document.getElementById("login-success");

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();
    successMessage.textContent = "";

    const formData = new FormData(loginForm);
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");

    const errors = {};

    if (email === "") {
        errors.email = "Email is required.";
    } else if (!email.includes("@")) {
        errors.email = "Please enter a valid email address.";
    }

    if (password === "") {
        errors.password = "Password is required.";
    }

    if (Object.keys(errors).length > 0) {
        showErrors(errors);
        return;
    }

    try {
        const user = await login({ email, password });
        successMessage.textContent = `Welcome back, ${user.name}!`;
        window.location.href = "/heart-of-greece/public/index.html";
    } catch (err) {
        if (err.message === "Invalid email or password.") {
            showErrors({ password: err.message });
        } else {
            alertError(err.message);
        }
    }
});