const API_URL = "../../api/admin.php";

const container = document.querySelector(".menu-section__items");
const status = document.getElementById("menu-status");
const summary = document.getElementById("summary");
const template = document.getElementById("card-template");
const search = document.getElementById("search");
const table = document.querySelector("[data-table]").dataset.table;

const views = {
    reservations: {
        title: (r) => `Reservation #${r.id_reservation} - ${r.customer}`,
        fields: { Date: "reservation_date", Time: "reservation_time", Guests: "guests", State: "state", Notes: "notes" },
    },
    payments: {
        title: (p) => `Payment #${p.id_payment} - €${p.amount}`,
        fields: { Reservation: "id_reservation", Method: "method", Date: "date" },
    },
    suppliers: {
        title: (s) => s.name,
        fields: { Contact: "contact_name", Phone: "phone", Email: "email", Category: "category" },
    },
    users: {
        title: (u) => u.name,
        fields: { Email: "email", Phone: "phone", Diet: "dietary_preference", Favorite: "favorite_dish", Role: "rol" },
    },
};

let rows = [];

const render = (list) => {
    container.replaceChildren(status);
    status.textContent = list.length ? "" : "No records found.";

    list.forEach((row) => {
        const clone = template.content.cloneNode(true);
        const view = views[table];

        clone.querySelector(".card__title").textContent = view.title(row);

        const caption = clone.querySelector(".card__caption");
        Object.entries(view.fields).forEach(([label, key]) => {
            const line = document.createElement("p");
            line.textContent = `${label}: ${row[key] ?? "-"}`;
            caption.append(line);
        });

        container.append(clone);
    });
};

async function loadData() {
    status.textContent = "Loading...";

    try {
        const response = await fetch(`${API_URL}?table=${table}`, { credentials: "same-origin" });
        const data = await response.json();

        if (!response.ok) throw new Error(data.error);

        rows = data.rows;

        if (data.summary) {
            summary.textContent =
                `Total earnings: €${Number(data.summary.total_earnings).toFixed(2)} ` +
                `(${data.summary.total_payments} payments)`;
        }

        render(rows);
    } catch (err) {
        console.error("Data not loaded:", err.message);
        status.textContent = err.message || "We couldn't load the data.";
    }
}

search.addEventListener("input", () => {
    const text = search.value.toLowerCase();
    render(rows.filter((row) => Object.values(row).join(" ").toLowerCase().includes(text)));
});

loadData();
