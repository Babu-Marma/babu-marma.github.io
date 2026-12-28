const root = document.documentElement;
const themeButton = document.querySelector(".theme-button");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  root.setAttribute("data-theme", "dark");
}

themeButton.setAttribute(
  "aria-label",
  savedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme"
);

themeButton.addEventListener("click", () => {
  const isDark = root.getAttribute("data-theme") === "dark";
  if (isDark) root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", "dark");
  localStorage.setItem("portfolio-theme", isDark ? "light" : "dark");
  themeButton.setAttribute(
    "aria-label",
    isDark ? "Switch to dark theme" : "Switch to light theme"
  );
});

const topbar = document.querySelector(".topbar");
const nav = document.querySelector(".nav");
const menuButton = document.querySelector(".menu-button");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const aiDialog = document.getElementById("ai-dialog");
document.getElementById("open-ai-dialog").addEventListener("click", () => aiDialog.showModal());
aiDialog.querySelector(".dialog-close").addEventListener("click", () => aiDialog.close());
aiDialog.addEventListener("click", event => {
  if (event.target === aiDialog) aiDialog.close();
});

const sqaDialog = document.getElementById("sqa-dialog");
document.getElementById("open-sqa-dialog").addEventListener("click", () => sqaDialog.showModal());
sqaDialog.querySelector(".dialog-close").addEventListener("click", () => sqaDialog.close());
sqaDialog.addEventListener("click", event => {
  if (event.target === sqaDialog) sqaDialog.close();
});

const backTop = document.querySelector(".back-top");
const navLinks = [...nav.querySelectorAll("a")];
const sections = [...document.querySelectorAll("main section[id], main div.stats")];

const updateOnScroll = () => {
  topbar.classList.toggle("scrolled", window.scrollY > 12);
  backTop.classList.toggle("visible", window.scrollY > 520);

  let active = "top";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) active = section.id || "top";
  });

  navLinks.forEach(link => {
    const isActive = link.getAttribute("href") === "#" + active;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
};

window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();

const revealTargets = document.querySelectorAll(
  ".section-head, .skill-card, .experience, .project-card, .education-card, .training-card, .contact-panel"
);

revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.transitionDelay = Math.min(index % 4, 3) * 55 + "ms";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(element => observer.observe(element));
