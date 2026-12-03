import { validateDish } from "./validators.js";
import { showErrors, clearErrors, alertError, alertSuccess } from "./ui.js";
import { createDish } from "./api.js";
import { requireAdmin } from "./auth.js";

if (!(await requireAdmin())) throw new Error("Administrator access required");

const dishForm = document.getElementById("add-dish-form");
const successMessage = document.getElementById("dish-success");

dishForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();
    successMessage.textContent = "";

    const formData = new FormData(dishForm);
    const errors = validateDish(formData);

    if (Object.keys(errors).length > 0) {
        showErrors(errors);
        return;
    }

    const payload = {
        name: String(formData.get("name") ?? "").trim(),
        price: Number(formData.get("price")),
        description: String(formData.get("description") ?? "").trim(),
        image: String(formData.get("image") ?? "").trim(),
    };

    try {
        const dish = await createDish(payload);
        dishForm.reset();
        successMessage.textContent = `"${dish.name}" was added to the menu.`;
        alertSuccess("Dish added", `"${dish.name}" is now part of the menu.`);
    } catch (err) {
        alertError(err.message);
    }
});

dishForm.addEventListener("reset", () => {
    clearErrors();
    successMessage.textContent = "";
});