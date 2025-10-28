// ====== DARK/LIGHT MODE TOGGLE ======
const modeToggle = document.createElement("button");
modeToggle.textContent = "Toggle Dark/Light Mode";
modeToggle.style.margin = "15px";
modeToggle.style.padding = "8px 15px";
modeToggle.style.cursor = "pointer";
modeToggle.style.border = "none";
modeToggle.style.borderRadius = "5px";
modeToggle.style.background = "#ffcc00";
modeToggle.style.color = "#000";
modeToggle.style.fontWeight = "600";

document.querySelector("header").appendChild(modeToggle);

modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});


// ====== MOBILE MENU TOGGLE ======
const menuButton = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Only run if elements exist
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    navLinks.classList.toggle("hidden"); // show/hide nav links
  });
}
 
// Simple Smooth Scrolling
const navLinksSmooth = document.querySelectorAll('a[href^="#"]');

navLinksSmooth.forEach(link => {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const targetSection = document.querySelector(this.getAttribute("href"));
    targetSection.scrollIntoView({
      behavior: "smooth"
    });
  });
});
