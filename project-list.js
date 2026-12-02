const grid = document.querySelector(".project-grid");
const cards = Array.from(grid.children);
const controls = document.querySelector(".project-controls");
const filters = Array.from(controls.querySelectorAll("[data-filter]"));
const sort = document.querySelector("#project-sort");
const status = document.querySelector(".project-status");
const pagination = document.querySelector(".project-pagination");
const pageSize = 9;

let activeFilter = "all";
let pageNumber = 1;

function projectDateKey(card) {
    const year = Number(card.dataset.year);
    const month = Number(card.dataset.month) || 0;
    return year ? year * 100 + month : 0;
}

function renderProjects(focusPage = false) {
    const matching = cards.filter((card) => {
        return activeFilter === "all" || card.dataset.category.split(" ").includes(activeFilter);
    });

    if (sort.value === "name") {
        matching.sort((first, second) => {
            const firstName = first.querySelector("h2").textContent;
            const secondName = second.querySelector("h2").textContent;
            return firstName.localeCompare(secondName, "en");
        });
    } else {
        matching.sort((first, second) => projectDateKey(second) - projectDateKey(first));
    }

    const start = (pageNumber - 1) * pageSize;
    const visible = new Set(matching.slice(start, start + pageSize));
    for (const card of cards) {
        card.hidden = !visible.has(card);
    }
    grid.append(...visible);

    status.classList.toggle("visually-hidden", matching.length > 0);
    status.textContent = matching.length
        ? `${matching.length} matching ${matching.length === 1 ? "project" : "projects"}.`
        : "No projects in this category yet.";

    const pageCount = Math.ceil(matching.length / pageSize);
    pagination.hidden = pageCount <= 1;
    if (pagination.hidden) {
        return;
    }

    const buttons = Array.from({ length: pageCount }, (_, index) => {
        const number = index + 1;
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = String(number);
        button.setAttribute("aria-label", `Page ${number}`);
        if (number === pageNumber) {
            button.setAttribute("aria-current", "page");
        }
        button.addEventListener("click", () => {
            pageNumber = number;
            renderProjects(true);
        });
        return button;
    });
    pagination.replaceChildren(...buttons);
    if (focusPage) {
        buttons[pageNumber - 1].focus();
    }
}

for (const filter of filters) {
    filter.addEventListener("click", () => {
        activeFilter = filter.dataset.filter;
        pageNumber = 1;
        for (const button of filters) {
            button.setAttribute("aria-pressed", String(button === filter));
        }
        renderProjects();
    });
}

sort.addEventListener("change", () => {
    pageNumber = 1;
    renderProjects();
});

controls.hidden = false;
renderProjects();
