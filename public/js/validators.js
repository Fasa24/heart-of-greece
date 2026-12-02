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

export function todayString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function validateReservation(formData) {
    const errors = {};

    const email = String(formData.get("email") ?? "").trim();
    const date = String(formData.get("date") ?? "");
    const time = String(formData.get("time") ?? "");
    const guests = Number(formData.get("guests"));
    const notes = String(formData.get("notes") ?? "").trim();

    if (email === "") {
        errors.email = "Email is required.";
    } else if (!email.includes("@")) {
        errors.email = "Please enter a valid email address.";
    }

    if (date === "") {
        errors.date = "Date is required.";
    } else if (date < todayString()) {
        errors.date = "The date cannot be in the past.";
    }

    if (time === "") {
        errors.time = "Time is required.";
    } else if (date === todayString()) {
        const now = new Date();
        const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        if (time <= current) {
            errors.time = "Please choose a future time.";
        }
    }

    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
        errors.guests = "Guests must be a number between 1 and 20.";
    }

    if (notes.length > 255) {
        errors.notes = "Notes must not exceed 255 characters.";
    }

    return errors;
}