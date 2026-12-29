(() => {
  "use strict";

  const menu = document.querySelector(".nav-menu");
  const toggle = menu?.querySelector(".nav-toggle");
  const links = menu?.querySelector(".navlinks");

  if (!menu || !toggle || !links) return;

  function setOpen(open) {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
    toggle.querySelector(".menu-icon").textContent = open ? "×" : "☰";
  }

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  links.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) setOpen(false);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
})();
