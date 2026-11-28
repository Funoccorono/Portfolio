const pageRoot = document.documentElement;
const themeStorageKey = "portfolio-theme";

try {
    if (localStorage.getItem(themeStorageKey) === "dark") {
        pageRoot.dataset.theme = "dark";
    }
} catch {
    // The theme still works for this page when storage is unavailable.
}

document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    toggle.setAttribute("aria-pressed", String(pageRoot.dataset.theme === "dark"));
    toggle.hidden = false;

    toggle.addEventListener("click", () => {
        const theme = pageRoot.dataset.theme === "dark" ? "light" : "dark";
        pageRoot.dataset.theme = theme;
        toggle.setAttribute("aria-pressed", String(theme === "dark"));

        try {
            localStorage.setItem(themeStorageKey, theme);
        } catch {
            // Keep the selected theme for the current page.
        }
    });

    const menu = document.querySelector(".nav-toggle");
    const navigation = document.querySelector(".site-nav");
    const mobileLayout = window.matchMedia("(max-width: 56rem)");

    function collapseMenu() {
        menu.setAttribute("aria-expanded", "false");
    }

    function updateMenu() {
        menu.hidden = !mobileLayout.matches;
        collapseMenu();
    }

    menu.addEventListener("click", () => {
        const expanded = menu.getAttribute("aria-expanded") === "true";
        menu.setAttribute("aria-expanded", String(!expanded));
    });
    navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            collapseMenu();
        }
    });
    menu.closest(".site-header").addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
            collapseMenu();
            menu.focus();
        }
    });

    mobileLayout.addEventListener("change", updateMenu);
    updateMenu();
});
