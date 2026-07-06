const themeToggle = document.querySelector(".theme-toggle");
const storedTheme = localStorage.getItem("site-theme");

if (storedTheme === "dark") {
  document.body.classList.add("dark");
}

themeToggle?.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem(
    "site-theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
});
