const contactForm = document.querySelector(".contact-form");
const directEmail = document.querySelector(".direct-email");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const fields = new FormData(contactForm);
    const subject = fields.get("subject").trim();
    const message = fields.get("message").trim().replace(/\r?\n/g, "\r\n");
    const body = [
        message,
        "",
        `From: ${fields.get("name").trim()}`,
        `Reply email: ${fields.get("email").trim()}`,
    ].join("\r\n");

    const draft = `${directEmail.href}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = draft;
});

contactForm.hidden = false;
