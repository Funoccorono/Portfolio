const gallery = document.querySelector(".project-gallery");
const stage = gallery.querySelector(".gallery-stage");
const slides = gallery.querySelector(".gallery-slides");
const image = gallery.querySelector(".gallery-image");
const previous = gallery.querySelector(".gallery-prev");
const next = gallery.querySelector(".gallery-next");
const count = gallery.querySelector(".gallery-count");
const caption = gallery.querySelector(".gallery-description");
const fullSize = gallery.querySelector(".gallery-full-size");
const thumbnailList = gallery.querySelector(".gallery-thumbnails");
const thumbnails = Array.from(thumbnailList.querySelectorAll("button"));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let current = -1;
let slideAnimation;

function showScreenshot(index) {
    const selected = (index + thumbnails.length) % thumbnails.length;
    if (selected === current) {
        return;
    }

    // Use the requested direction so wraparound moves the same way as the control.
    const direction = Math.sign(index - current);
    const thumbnail = thumbnails[selected];
    const screenshot = thumbnail.querySelector("img");

    slideAnimation?.cancel();
    slides.querySelector(".gallery-outgoing")?.remove();
    const canSlide = current >= 0 && !reducedMotion.matches && typeof slides.animate === "function"
        && image.complete && image.naturalWidth > 0 && screenshot.complete && screenshot.naturalWidth > 0;
    const outgoing = canSlide ? image.cloneNode() : null;

    current = selected;
    image.src = screenshot.src;
    image.alt = screenshot.alt;
    fullSize.href = screenshot.src;
    caption.textContent = thumbnail.dataset.caption;
    count.textContent = `${current + 1} / ${thumbnails.length}`;

    for (const item of thumbnails) {
        item.setAttribute("aria-pressed", String(item === thumbnail));
    }

    if (outgoing) {
        outgoing.className = "gallery-outgoing";
        outgoing.alt = "";
        outgoing.setAttribute("aria-hidden", "true");
        outgoing.style.left = `${-direction * 100}%`;
        slides.append(outgoing);
        slideAnimation = slides.animate(
            [{ transform: `translateX(${direction * 100}%)` }, { transform: "translateX(0)" }],
            { duration: 340, easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" }
        );
        slideAnimation.onfinish = () => outgoing.remove();
    }
}

if (thumbnails.length > 1) {
    previous.addEventListener("click", () => showScreenshot(current - 1));
    next.addEventListener("click", () => showScreenshot(current + 1));
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener("click", () => showScreenshot(index));
    });

    gallery.addEventListener("keydown", (event) => {
        const offsets = { ArrowLeft: -1, ArrowRight: 1, Home: -current, End: thumbnails.length - current - 1 };
        if (Object.hasOwn(offsets, event.key)) {
            event.preventDefault();
            showScreenshot(current + offsets[event.key]);
        }
    });

    let touchStart;
    stage.addEventListener("touchstart", (event) => {
        touchStart = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    stage.addEventListener("touchend", (event) => {
        if (!touchStart) {
            return;
        }
        const touchEnd = event.changedTouches[0];
        const horizontal = touchEnd.clientX - touchStart.clientX;
        const vertical = touchEnd.clientY - touchStart.clientY;
        touchStart = null;
        if (Math.abs(horizontal) > 45 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) {
            showScreenshot(current - Math.sign(horizontal));
        }
    }, { passive: true });
    stage.addEventListener("touchcancel", () => {
        touchStart = null;
    }, { passive: true });

    showScreenshot(0);
    for (const control of [previous, next, count, thumbnailList]) {
        control.hidden = false;
    }
}
