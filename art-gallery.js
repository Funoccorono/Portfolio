const artGrid = document.querySelector(".art-grid");
const artCards = Array.from(artGrid.querySelectorAll(".art-card"));
const artFilters = document.querySelector(".category-filters");
const artCount = document.querySelector(".art-count");

function filterArt(selected) {
    const category = selected.dataset.filter;
    let visibleCount = 0;

    for (const card of artCards) {
        const visible = category === "all" || card.dataset.category === category;
        card.hidden = !visible;
        visibleCount += Number(visible);
    }
    for (const button of artFilters.querySelectorAll("button")) {
        button.setAttribute("aria-pressed", String(button === selected));
    }
    artCount.textContent = `${visibleCount} ${visibleCount === 1 ? "artwork" : "artworks"}`;
}

for (const button of artFilters.querySelectorAll("button")) {
    button.addEventListener("click", () => filterArt(button));
}
artFilters.hidden = false;
