// Contact details for Hafizah Maryam
const WHATSAPP_NUMBER = "923232699021"; // International format, digits only
const INSTAGRAM_USERNAME = "hafizah.maryam.tajweed";

const whatsappLink = document.getElementById("whatsapp-link");
const message = encodeURIComponent("Assalamu Alaikum Hafizah Maryam. I am interested in your online Quran and Tajweed classes. Please share the course details, fees and available timings.");
whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

document.getElementById("instagram-link").href =
  `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;
document.getElementById("year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});
navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});
