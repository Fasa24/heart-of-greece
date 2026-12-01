export function validateForm(formData) {
    const errors = {};

    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const password = String(formData.get("password") ?? "");
    const phone = String(formData.get("phone") ?? "").trim();

    if (fullName === "") {
        errors.fullName = "Full name is required.";
    } else if (fullName.length < 3) {
        errors.fullName = "Full name must have at least 3 characters.";
    }

    if (email === "") {
        errors.email = "Email is required.";
    } else if (!email.includes("@")) {
        errors.email = "Please enter a valid email address.";
    }

    if (password === "") {
        errors.password = "Password is required.";
    } else if (password.length < 8) {
        errors.password = "Password must be at least 8 characters long.";
    }

    if (phone === "") {
        errors.phone = "Phone number is required.";
    } else if (!/^[0-9]{10}$/.test(phone)) {
        errors.phone = "Phone number must contain exactly 10 digits.";
    }

    return errors;
}