const MENU_ENDPOINT = "/heart-of-greece/api/menu.php";
const USERS_ENDPOINT = "/heart-of-greece/api/users.php";
const RESERVATIONS_ENDPOINT = "/heart-of-greece/api/reservations.php";

export async function getMenu() {
    const res = await fetch(MENU_ENDPOINT);
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
}

export async function createDish(dish) {
    const res = await fetch(MENU_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dish),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Failed to create dish");
    return data;
}

export async function createUser(user) {
    const res = await fetch(USERS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
    });
    const data = await res.json();
    if (!res.ok) {
        const error = new Error(data.error ?? "Failed to create account");
        error.field = data.field;
        throw error;
    }
    return data;
}

export async function createReservation(reservation) {
    const res = await fetch(RESERVATIONS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reservation),
    });
    const data = await res.json();
    if (!res.ok) {
        const error = new Error(data.error ?? "Failed to create reservation");
        error.field = data.field;
        throw error;
    }
    return data;
}