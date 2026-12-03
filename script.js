const root = document.documentElement;
const toggle = document.querySelector(".theme-toggle");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

function currentTheme() {
  return root.dataset.theme || (prefersLight.matches ? "light" : "dark");
}

toggle.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // Storage can be unavailable (private mode); the theme still switches for this visit.
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
