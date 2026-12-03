import { validateDish } from "./validators.js";
import { showErrors, clearErrors, alertError, alertSuccess } from "./ui.js";
import { getMenu, updateDish } from "./api.js";
import { requireAdmin } from "./auth.js";

if (!(await requireAdmin())) throw new Error("Administrator access required");

const editForm = document.getElementById("edit-dish-form");
const select = document.getElementById("dish-select");
const fields = document.getElementById("dish-fields");
const successMessage = document.getElementById("edit-success");

const nameInput = document.getElementById("dish-name");
const priceInput = document.getElementById("dish-price");
const descriptionInput = document.getElementById("dish-description");
const imageInput = document.getElementById("dish-image");

let dishes = [];

const fillForm = (dish) => {
    nameInput.value = dish.name;
    priceInput.value = dish.price;
    descriptionInput.value = dish.description;
    imageInput.value = dish.image;
};

const clearForm = () => {
    nameInput.value = "";
    priceInput.value = "";
    descriptionInput.value = "";
    imageInput.value = "";
};

const renderOptions = (selectedId = "") => {
    select.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Choose a dish";
    select.append(placeholder);

    dishes.forEach((dish) => {
        const option = document.createElement("option");
        option.value = String(dish.id);
        option.textContent = `${dish.name} (€${dish.price})`;
        select.append(option);
    });

    select.value = String(selectedId);
};

async function loadDishes(selectedId = "") {
    try {
        dishes = await getMenu();
        renderOptions(selectedId);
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

    const dish = dishes.find((item) => String(item.id) === select.value);

    if (!dish) {
        clearForm();
        fields.disabled = true;
        return;
    }

    fillForm(dish);
    fields.disabled = false;
});

editForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearErrors();
    successMessage.textContent = "";

    if (select.value === "") {
        showErrors({ dish: "Please choose a dish to edit." });
        return;
    }

    const formData = new FormData(editForm);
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
        const dish = await updateDish(select.value, payload);
        await loadDishes(dish.id);
        successMessage.textContent = `"${dish.name}" was updated.`;
        alertSuccess("Dish updated", `"${dish.name}" was saved successfully.`);
    } catch (err) {
        alertError(err.message);
    }
});

loadDishes();