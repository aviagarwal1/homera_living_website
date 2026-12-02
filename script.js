// Replace this with your Homera Living WhatsApp number in international format.
// Example for India: 919876543210 (no +, spaces or dashes).
const HOMERA_WHATSAPP_NUMBER = "918826262057";

function openWhatsApp(message) {
  if (!/^91\d{10}$/.test(HOMERA_WHATSAPP_NUMBER)) {
    alert("Please add your Homera Living WhatsApp number in script.js before publishing.");
    return;
  }
  window.open(`https://wa.me/${HOMERA_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}

document.querySelectorAll(".whatsapp-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();
    openWhatsApp("Hello Homera Living, I would like to know more about your home furnishing and consultation services.");
  });
});

document.querySelectorAll("[data-enquiry='designer']").forEach(link => {
  link.addEventListener("click", () => {
    // The consultation form remains available below for project details.
  });
});

document.getElementById("enquiry-form").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const message = [
    "Hello Homera Living, I would like to enquire about a consultation.",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("interest")}`,
    `Room: ${data.get("room") || "Not specified"}`,
    `Requirement: ${data.get("message") || "Not specified"}`
  ].join("\n");
  openWhatsApp(message);
});

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
