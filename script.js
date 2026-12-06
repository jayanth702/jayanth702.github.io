// Personalize your portfolio by editing the values below.
const portfolioEmail = "mummidijay19@gmail.com"; // Add your email address between the quotes.
const portfolioLinkedIn = "www.linkedin.com/in/mummidi-jayanth-0aa156295"; // Optional: paste your LinkedIn profile URL.

document.getElementById("year").textContent = new Date().getFullYear();

const emailLink = document.getElementById("emailLink");
if (portfolioEmail.trim()) {
  emailLink.href = `mailto:${portfolioEmail.trim()}`;
  emailLink.textContent = portfolioEmail.trim();
} else {
  emailLink.href = "https://github.com/jayanth702";
  emailLink.textContent = "Add your email in script.js";
  emailLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Open script.js and add your email address to portfolioEmail.");
  });
}

if (portfolioLinkedIn.trim()) {
  document.querySelectorAll('a[href="https://www.linkedin.com/"]').forEach((link) => {
    link.href = portfolioLinkedIn.trim();
  });
}

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.textContent = open ? "×" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});
