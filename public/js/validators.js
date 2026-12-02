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

export function validateDish(formData) {
    const errors = {};

    const name = String(formData.get("name") ?? "").trim();
    const price = Number(formData.get("price"));
    const description = String(formData.get("description") ?? "").trim();
    const image = String(formData.get("image") ?? "").trim();

    if (name === "") {
        errors.name = "Dish name is required.";
    } else if (name.length < 3) {
        errors.name = "Dish name must have at least 3 characters.";
    } else if (name.length > 100) {
        errors.name = "Dish name must not exceed 100 characters.";
    }

    if (formData.get("price") === "" || Number.isNaN(price)) {
        errors.price = "Price is required.";
    } else if (price <= 0) {
        errors.price = "Price must be greater than 0.";
    } else if (price >= 100000) {
        errors.price = "Price is too high.";
    }

    if (description === "") {
        errors.description = "Description is required.";
    } else if (description.length < 5) {
        errors.description = "Description must have at least 5 characters.";
    }

    if (image.length > 255) {
        errors.image = "Image path must not exceed 255 characters.";
    }

    return errors;
}