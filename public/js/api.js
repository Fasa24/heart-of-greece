const MENU_ENDPOINT = "/heart-of-greece/api/menu.php";
const USERS_ENDPOINT = "/heart-of-greece/api/users.php";
const RESERVATIONS_ENDPOINT = "/heart-of-greece/api/reservations.php";

const AUTH_ENDPOINT = "/heart-of-greece/api/auth.php";

export async function getSession() {
    try {
        const res = await fetch(AUTH_ENDPOINT, { cache: "no-store" });
        if (!res.ok) return { logged_in: false };
        return await res.json();
    } catch {
        return { logged_in: false };
    }
}

export async function login(credentials) {
    const res = await fetch(AUTH_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(credentials),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Failed to log in");
    return data;
}

export async function logout() {
    await fetch(AUTH_ENDPOINT, { method: "DELETE" });
}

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

export async function updateDish(id, dish) {
    const res = await fetch(`${MENU_ENDPOINT}?id=${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dish),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Failed to update dish");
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

export async function deleteDish(id) {
    const res = await fetch(`${MENU_ENDPOINT}?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
    });

    if (res.ok) return true;

    let message = "Failed to delete dish";

    try {
        const data = await res.json();
        message = data.error ?? message;
    } catch {}

    throw new Error(message);
}
