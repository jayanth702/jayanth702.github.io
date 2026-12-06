
/* =========================================
   JAYANTH PORTFOLIO — PERSONAL SETTINGS
========================================= */

const portfolioEmail = "mummidijay19@gmail.com";

const portfolioLinkedIn =
  "https://www.linkedin.com/in/mummidi-jayanth-0aa156295/";

const portfolioGitHub = "https://github.com/jayanth702";


/* =========================================
   CURRENT YEAR
========================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   EMAIL CONTACT
========================================= */

const emailLink = document.getElementById("emailLink");

if (emailLink) {
  if (portfolioEmail.trim()) {
    emailLink.href = `mailto:${portfolioEmail.trim()}`;
    emailLink.textContent = portfolioEmail.trim();
  } else {
    emailLink.href = portfolioGitHub;
    emailLink.textContent = "Contact me";
  }
}


/* =========================================
   LINKEDIN PROFILE
========================================= */

if (portfolioLinkedIn.trim()) {
  const linkedinButtons = document.querySelectorAll(
    'a[href="https://www.linkedin.com/"]'
  );

  linkedinButtons.forEach((link) => {
    link.href = portfolioLinkedIn.trim();
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}


/* =========================================
   GITHUB PROFILE
========================================= */

if (portfolioGitHub.trim()) {
  const githubButtons = document.querySelectorAll(
    'a[href="https://github.com/jayanth702"]'
  );

  githubButtons.forEach((link) => {
    link.href = portfolioGitHub;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}


/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

      menuToggle.textContent = "☰";
    });
  });
}
