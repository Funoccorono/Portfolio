const imageViewer = document.querySelector(".image-viewer");
const imageViewerTitle = imageViewer.querySelector("h2");
const enlargedImage = imageViewer.querySelector("img");
const originalImageLink = imageViewer.querySelector(".image-viewer-original");
let imageTrigger;

if (typeof imageViewer.showModal === "function") {
    for (const link of document.querySelectorAll("[data-image-viewer]")) {
        link.addEventListener("click", (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
                return;
            }
            event.preventDefault();

            imageTrigger = link;
            const thumbnail = link.querySelector("img");
            const artworkHeading = link.closest(".art-card")?.querySelector("h3");
            imageViewerTitle.textContent = artworkHeading?.textContent ?? thumbnail.alt;
            enlargedImage.alt = thumbnail.alt;
            enlargedImage.src = link.href;
            originalImageLink.href = link.href;
            imageViewer.showModal();
        });
    }

    imageViewer.querySelector(".image-viewer-close").addEventListener("click", () => imageViewer.close());
    imageViewer.addEventListener("click", (event) => {
        if (event.target === imageViewer) {
            imageViewer.close();
        }
    });
    imageViewer.addEventListener("close", () => {
        if (!imageViewer.open) {
            enlargedImage.removeAttribute("src");
            imageTrigger?.focus({ preventScroll: true });
        }
    });
}
