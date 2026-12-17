// Add your real contact details below before publishing.
const WHATSAPP_NUMBER = "923232699021"; // Example: 923001234567 (country code, no + or spaces)
const INSTAGRAM_USERNAME = "hafizah.maryam.tajweed";

const whatsappLink = document.getElementById("whatsapp-link");
if (WHATSAPP_NUMBER.trim()) {
  const message = encodeURIComponent("Assalamu Alaikum Hafizah Maryam. I am interested in your online Quran and Tajweed classes. Please share the details.");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER.trim()}?text=${message}`;
} else {
  whatsappLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Please add your WhatsApp number in script.js before publishing the website.");
  });
}

const instagramLink = document.getElementById("instagram-link");
if (INSTAGRAM_USERNAME.trim()) {
  instagramLink.href = `https://www.instagram.com/${INSTAGRAM_USERNAME.trim().replace(/^@/, "")}/`;
}
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
