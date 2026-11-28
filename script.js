const themeToggleButton = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

// แก้ไขข้อความบนปุ่มสลับโหมดสว่าง/มืดได้ที่นี่
const THEME_LABELS = {
  light: "Light mode",
  dark: "Dark mode",
};

function applyTheme(theme) {
  const isDark = theme === "dark";
  rootElement.setAttribute("data-bs-theme", theme);

  if (themeToggleButton) {
    themeToggleButton.textContent = isDark ? THEME_LABELS.dark : THEME_LABELS.light;
    themeToggleButton.setAttribute("aria-pressed", String(isDark));
  }
}

if (themeToggleButton) {
  const initialTheme =
    rootElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
  applyTheme(initialTheme);

  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
}
