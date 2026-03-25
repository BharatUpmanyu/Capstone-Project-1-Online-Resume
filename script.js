(function () {
  const storageKey = "theme-preference";

  function getPreferredTheme() {
    const savedTheme = localStorage.getItem(storageKey);
    if (savedTheme === "dark" || savedTheme === "light") {
      return savedTheme;
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function applyTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");
  }

  function updateToggleButton(button) {
    const isDark = document.body.classList.contains("dark-mode");
    button.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    button.setAttribute("aria-pressed", String(isDark));
  }

  document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("theme-toggle");
    const preferredTheme = getPreferredTheme();

    applyTheme(preferredTheme);

    if (!toggleButton) {
      return;
    }

    updateToggleButton(toggleButton);

    toggleButton.addEventListener("click", function () {
      const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
      applyTheme(nextTheme);
      localStorage.setItem(storageKey, nextTheme);
      updateToggleButton(toggleButton);
    });
  });
})();
