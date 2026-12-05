import { alertError, alertSuccess } from "./ui.js";
import { requireAdmin } from "./auth.js";

if (!(await requireAdmin())) throw new Error("Administrator access required");

const form = document.getElementById("add-payment-form");
const successMessage = document.getElementById("form-success");
const select = document.getElementById("payment-reservation");

async function loadReservations() {
    try {
        const response = await fetch("../../api/admin.php?table=reservations");
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);

        select.replaceChildren(new Option("Choose a reservation", ""));
        data.rows
            .filter((r) => r.state === "pending" || r.state === "confirmed")
            .forEach((r) => {
                const text = `#${r.id_reservation} - ${r.customer} (${r.reservation_date})`;
                select.add(new Option(text, r.id_reservation));
            });
    } catch (err) {
        alertError(err.message);
    }
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    successMessage.textContent = "";

    if (!form.reportValidity()) return;

    const payload = Object.fromEntries(new FormData(form));

    try {
        const response = await fetch("../../api/payments.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);

        form.reset();
        successMessage.textContent = "The payment was registered.";
        alertSuccess("Payment added", successMessage.textContent);
        await loadReservations();
    } catch (err) {
        alertError(err.message);
    }
});

form.addEventListener("reset", () => (successMessage.textContent = ""));

loadReservations();
