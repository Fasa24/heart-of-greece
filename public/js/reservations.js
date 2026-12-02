import { validateReservation, todayString } from "./validators.js";
import { showErrors, clearErrors, alertError, alertSuccess } from "./ui.js";
import { createReservation } from "./api.js";

const reservationForm = document.getElementById("reservation-form");
const successMessage = document.getElementById("reservation-success");
const dateInput = document.getElementById("date");

dateInput.min = todayString();

reservationForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();
    successMessage.textContent = "";

    const formData = new FormData(reservationForm);
    const errors = validateReservation(formData);

    if (Object.keys(errors).length > 0) {
        showErrors(errors);
        return;
    }

    const payload = {
        email: String(formData.get("email") ?? "").trim(),
        date: String(formData.get("date") ?? ""),
        time: String(formData.get("time") ?? ""),
        guests: Number(formData.get("guests")),
        notes: String(formData.get("notes") ?? "").trim(),
    };

    try {
        const reservation = await createReservation(payload);
        reservationForm.reset();
        successMessage.textContent =
            `Reservation #${reservation.id} saved for ${reservation.date} at ${reservation.time}. We will confirm it soon.`;
        alertSuccess(
            "Reservation received",
            `Table for ${reservation.guests} on ${reservation.date} at ${reservation.time}. We will confirm it soon.`
        );
    } catch (err) {
        if (err.field) {
            showErrors({ [err.field]: err.message });
        } else {
            alertError(err.message);
        }
    }
});

reservationForm.addEventListener("reset", () => {
    clearErrors();
    successMessage.textContent = "";
});