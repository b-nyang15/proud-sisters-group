/* =========================================================
   PROUD SISTERS GROUP
   CONTACT FORM - WHATSAPP INTEGRATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  if (!contactForm || !contactStatus) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const subject = document.getElementById("contactSubject").value;
    const message = document.getElementById("contactMessage").value.trim();

    contactStatus.textContent = "";
    contactStatus.classList.remove("success", "error");

    if (!name || !phone || !subject || !message) {
      contactStatus.textContent =
        "Please complete all fields before continuing.";

      contactStatus.classList.add("error");
      return;
    }

    const whatsappMessage = [
      "Hello Proud Sisters Group,",
      "",
      `My name is: ${name}`,
      `My phone number: ${phone}`,
      `Subject: ${subject}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const whatsappURL =
      "https://wa.me/254740383673?text=" + encodeURIComponent(whatsappMessage);

    const whatsappWindow = window.open(
      whatsappURL,
      "_blank",
      "noopener,noreferrer",
    );

    contactStatus.textContent = whatsappWindow
      ? "WhatsApp has opened. Please review and send your message."
      : "WhatsApp could not open automatically. Please allow pop-ups and try again.";

    contactStatus.classList.add(whatsappWindow ? "success" : "error");
  });
});
