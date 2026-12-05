import { getSession, logout } from "./api.js";
 
const BASE = "/heart-of-greece/public";
 
const adminLinks = [
    { href: `${BASE}/pages/menuAdmin.html`, text: "MenuAdmin", title: "Menu Admin" }
    /*
    { href: `${BASE}/pages/addNewDish.html`, text: "Add Dish", title: "Add New Dish" },
    { href: `${BASE}/pages/editDish.html`, text: "Edit Dish", title: "Edit a Dish" },
    { href: `${BASE}/pages/deleteDish.html`, text: "Delete Dish", title: "Delete a Dish" },
     */
];
 
const isAdmin = (session) =>
    Boolean(session.logged_in) &&
    String(session.rol).trim().toLowerCase() === "admin";
 
const createLink = (href, text, title) => {
    const link = document.createElement("a");
    link.className = "header__link";
    link.href = href;
    link.textContent = text;
    link.title = title;
    link.target = "_self";
    return link;
};
 
async function buildNav() {
    const session = await getSession();
    console.log("Sesión:", session);
 
    const nav = document.querySelector(".header__nav");
 
    if (!nav) return session;
 
    if (isAdmin(session)) {
        adminLinks.forEach(({ href, text, title }) => {
            nav.append(createLink(href, text, title));
        });
    }
 
    if (session.logged_in) {
        const logoutLink = createLink("#", `Log out (${session.name})`, "Log out");
        logoutLink.addEventListener("click", async (event) => {
            event.preventDefault();
            await logout();
            window.location.href = `${BASE}/index.html`;
        });
        nav.append(logoutLink);
        
    } else {
        nav.append(createLink(`${BASE}/pages/login.html`, "Log in", "Log in to your account"));
    }
 
    return session;
}
 
let sessionPromise = null;
 
export function initAuth() {
    if (!sessionPromise) sessionPromise = buildNav();
    return sessionPromise;
}
 
export async function requireAdmin() {
    const main = document.querySelector("main");
    if (main) main.hidden = true;
 
    const session = await initAuth();
 
    if (!isAdmin(session)) {
        window.location.replace(`${BASE}/pages/login.html`);
        return false;
    }
 
    if (main) main.hidden = false;
    return true;
}
 