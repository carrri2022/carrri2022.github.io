(() => {
  "use strict";

  // Configure your email and predefined subject line
  const YOUR_EMAIL = "your-email@example.com";
  const PREDEFINED_SUBJECT = "Project Idea Suggestion — Portfolio Site";

  const $ = id => document.getElementById(id);

  // Sync light/dark theme with localStorage (matches main.js)
  const theme = $("theme");
  const savedTheme = localStorage.getItem("portfolio-theme");

  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    theme.textContent = mode === "dark" ? "☀" : "☾";
    theme.setAttribute("aria-label", `Switch to ${mode === "dark" ? "light" : "dark"} mode`);
  }

  setTheme(savedTheme === "dark" || savedTheme === "light" ? savedTheme : "light");

  theme.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  // Set current footer year
  $("year").textContent = new Date().getFullYear();

  // Handle suggestion form submission
  const form = $("suggestion-form");
  const status = $("form-status");

  form.addEventListener("submit", event => {
    event.preventDefault();

    const title = $("idea-title").value.trim();
    const category = $("idea-category").value;
    const details = $("idea-details").value.trim();
    const sender = $("sender-name").value.trim() || "Anonymous";

    const bodyLines = [
      `Project Idea: ${title}`,
      `Category: ${category}`,
      `Suggested By: ${sender}`,
      "",
      "Details:",
      details
    ];

    const mailtoUrl =
      `mailto:${encodeURIComponent(YOUR_EMAIL)}` +
      `?subject=${encodeURIComponent(PREDEFINED_SUBJECT)}` +
      `&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    status.textContent = "Opening your email client with your suggestion...";
    window.location.href = mailtoUrl;
  });
})();
