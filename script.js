
/* ==========================================
   JAYANTH PORTFOLIO - PERSONAL DETAILS
========================================== */

const portfolioEmail = "mummidijay19@gmail.com";

const portfolioLinkedIn =
  "https://www.linkedin.com/in/mummidi-jayanth-0aa156295/";

const portfolioGitHub =
  "https://github.com/jayanth702";


/* ==========================================
   UPDATE COPYRIGHT YEAR
========================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* ==========================================
   EMAIL CONTACT
========================================== */

const emailLink = document.getElementById("emailLink");

if (emailLink) {
  emailLink.href = `mailto:${portfolioEmail}`;
  emailLink.textContent = portfolioEmail;
}


/* ==========================================
   LINKEDIN BUTTONS
   Fixes incorrect relative LinkedIn URLs
========================================== */

document.querySelectorAll("a").forEach((link) => {
  const linkText = link.textContent.toLowerCase().trim();

  const isLinkedIn =
    linkText.includes("linkedin") ||
    link.href.includes("linkedin.com") ||
    link.getAttribute("href")?.includes("linkedin.com");

  if (isLinkedIn) {
    link.href = portfolioLinkedIn;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});


/* ==========================================
   GITHUB BUTTONS
========================================== */

document.querySelectorAll("a").forEach((link) => {
  const linkText = link.textContent.toLowerCase().trim();

  const isGitHub =
    linkText.includes("github") ||
    link.href.includes("github.com");

  if (isGitHub) {
    link.href = portfolioGitHub;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});


/* ==========================================
   MOBILE NAVIGATION
========================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
      );

      menuToggle.textContent = "☰";
    });
  });
}
