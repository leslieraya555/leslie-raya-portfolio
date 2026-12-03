"use strict";

// Update the copyright year in the footer.
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// Mobile navigation. The breakpoint matches style.css.
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const mobileLayout = window.matchMedia("(max-width: 720px)");

if (menuToggle && siteNav) {
  function setMenuOpen(isOpen) {
    siteNav.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!siteNav.classList.contains("open"));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteNav.classList.contains("open")) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  mobileLayout.addEventListener("change", () => setMenuOpen(false));
}

// Light and dark themes. Use dark on the first visit.
const themeToggle = document.getElementById("themeToggle");
const themeKey = "portfolio-theme";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    const isLight = theme === "light";
    const label = isLight ? "Switch to dark mode" : "Switch to light mode";

    themeToggle.textContent = isLight ? "☾" : "☀";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  }
}

let initialTheme = "dark";

try {
  if (localStorage.getItem(themeKey) === "light") {
    initialTheme = "light";
  }
} catch {
  // Storage can be unavailable in some browser settings.
}

applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.dataset.theme;
    const nextTheme = currentTheme === "light" ? "dark" : "light";

    applyTheme(nextTheme);

    try {
      localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The selected theme still works for this visit.
    }
  });
}