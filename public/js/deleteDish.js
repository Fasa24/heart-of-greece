import { showErrors, clearErrors, alertError, alertSuccess, confirmAction } from "./ui.js";
import { getMenu, deleteDish } from "./api.js";

import { requireAdmin } from "./auth.js";

if (!(await requireAdmin())) throw new Error("Administrator access required");

const deleteForm = document.getElementById("delete-dish-form");
const select = document.getElementById("dish-select");
const successMessage = document.getElementById("delete-success");

let dishes = [];

const renderOptions = () => {
    select.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = dishes.length ? "Choose a dish" : "No dishes available";
    select.append(placeholder);

    dishes.forEach((dish) => {
        const option = document.createElement("option");
        option.value = String(dish.id);
        option.textContent = `${dish.name} (€${dish.price})`;
        select.append(option);
    });
};

async function loadDishes() {
    try {
        dishes = await getMenu();
        renderOptions();
    } catch (err) {
        select.replaceChildren();
        const option = document.createElement("option");
        option.value = "";
        option.textContent = "Could not load dishes";
        select.append(option);
        alertError("We couldn't load the menu. Please try again later.");
    }
}

select.addEventListener("change", () => {
    clearErrors();
    successMessage.textContent = "";
});

deleteForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();
    successMessage.textContent = "";

    if (select.value === "") {
        showErrors({ dish: "Please choose a dish to delete." });
        return;
    }

    const dish = dishes.find((item) => String(item.id) === select.value);
    const dishName = dish ? dish.name : "this dish";

    const confirmed = await confirmAction(
        "Delete dish?",
        `"${dishName}" will be removed from the menu permanently.`,
        "Yes, delete it"
    );

    if (!confirmed) return;

    try {
        await deleteDish(select.value);
        await loadDishes();
        successMessage.textContent = `"${dishName}" was deleted.`;
        alertSuccess("Dish deleted", `"${dishName}" was removed from the menu.`);
    } catch (err) {
        alertError(err.message);
    }
});

loadDishes();