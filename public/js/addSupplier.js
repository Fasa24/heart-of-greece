import { alertError, alertSuccess } from "./ui.js";
import { requireAdmin } from "./auth.js";

if (!(await requireAdmin())) throw new Error("Administrator access required");

const form = document.getElementById("add-supplier-form");
const successMessage = document.getElementById("form-success");

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    successMessage.textContent = "";

    if (!form.reportValidity()) return;

    const payload = Object.fromEntries(new FormData(form));

    try {
        const response = await fetch("../../api/suppliers.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error);

        form.reset();
        successMessage.textContent = `"${data.name}" was added to the suppliers.`;
        alertSuccess("Supplier added", successMessage.textContent);
    } catch (err) {
        alertError(err.message);
    }
});

form.addEventListener("reset", () => (successMessage.textContent = ""));
