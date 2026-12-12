/* =========================================================
   PROUD SISTERS GROUP
   SHARED WEBSITE INTERACTIONS
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  /* ---------- THEME SWITCHING ---------- */

  const themeButtons = document.querySelectorAll(
    "[data-theme-toggle], .theme-toggle",
  );

  const savedTheme = localStorage.getItem("psg-theme");

  const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)")
    .matches
    ? "dark"
    : "light";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    themeButtons.forEach((button) => {
      const icon = button.querySelector("[data-theme-icon]");

      const label =
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode";

      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);

      if (icon) {
        icon.textContent = theme === "dark" ? "☀" : "☾";
      } else {
        button.textContent = theme === "dark" ? "☀" : "☾";
      }
    });
  }

  applyTheme(savedTheme || preferredTheme);

  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme =
        root.getAttribute("data-theme") === "dark" ? "light" : "dark";

      applyTheme(nextTheme);
      localStorage.setItem("psg-theme", nextTheme);
    });
  });

  /* ---------- MOBILE NAVIGATION ---------- */

  const menuToggle = document.querySelector("[data-menu-toggle], .menu-toggle");

  const navigation = document.querySelector("[data-nav-menu], .main-nav");

  function closeMenu() {
    if (!menuToggle || !navigation) return;

    navigation.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu",
      );
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) closeMenu();
    });
  }

  /* ---------- SCROLL REVEAL ---------- */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px",
      },
    );

    revealElements.forEach((element) => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach((element) => {
      element.classList.add("is-visible");
    });
  }

  /* ---------- BACK TO TOP ---------- */

  const backToTop = document.querySelector("[data-back-to-top], .back-to-top");

  function updateBackToTop() {
    if (!backToTop) return;

    backToTop.classList.toggle("visible", window.scrollY > 450);
  }

  window.addEventListener("scroll", updateBackToTop, {
    passive: true,
  });

  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", (event) => {
      event.preventDefault();

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }

  /* ---------- AUTOMATIC CURRENT YEAR ---------- */

  document
    .querySelectorAll("[data-current-year], #currentYear")
    .forEach((element) => {
      element.textContent = new Date().getFullYear();
    });
});
