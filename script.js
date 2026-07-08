const html = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
const themeIcon = themeBtn.querySelector("i");
if (localStorage.getItem("theme") === "dark") {
  html.setAttribute("data-theme", "dark");
  themeIcon.className = "fa-regular fa-sun";
}
themeBtn.addEventListener("click", () => {
  const isDark = html.getAttribute("data-theme") === "dark";
  if (isDark) {
    html.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
    themeIcon.className = "fa-regular fa-moon";
  } else {
    html.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    themeIcon.className = "fa-regular fa-sun";
  }
});

document.getElementById("filterButtons").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
});
