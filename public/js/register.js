import { validateForm } from "./validators.js";
import { showErrors, clearErrors, alertError, alertSuccess } from "./ui.js";
import { createUser } from "./api.js";

const registerForm = document.getElementById("register-form");
const successMessage = document.getElementById("register-success");

registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();
    successMessage.textContent = "";

    const formData = new FormData(registerForm);
    const errors = validateForm(formData);

    if (Object.keys(errors).length > 0) {
        showErrors(errors);
        return;
    }

    const payload = {
        name: String(formData.get("fullName") ?? "").trim(),
        email: String(formData.get("email") ?? "").trim(),
        password: String(formData.get("password") ?? ""),
        phone: String(formData.get("phone") ?? "").trim(),
        dietary_preference: String(formData.get("diet") ?? "None"),
        favorite_dish: String(formData.get("favoriteDish") ?? "").trim(),
    };

    try {
        const user = await createUser(payload);
        registerForm.reset();
        successMessage.textContent = "Your account was created successfully!";
        alertSuccess("Account created", `Welcome to Heart of Greece, ${user.name}!`);
    } catch (err) {
        if (err.field) {
            showErrors({ [err.field]: err.message });
        } else {
            alertError(err.message);
        }
    }
});

registerForm.addEventListener("reset", () => {
    clearErrors();
    successMessage.textContent = "";
});