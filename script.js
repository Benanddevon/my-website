const themeBtn = document.getElementById("themeBtn");
const statusText = document.getElementById("status");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  statusText.textContent = isDark ? "Dark mode enabled" : "Light mode enabled";
});
