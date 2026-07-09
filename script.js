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

let currentFilter = "all";

document.getElementById("filterButtons").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document
    .querySelectorAll(".filter-btn")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilter = btn.dataset.filter;
  filterTasks();
});

function filterTasks() {
  document.querySelectorAll(".task").forEach((task) => {
    const checked = task.querySelector('input[type="checkbox"]').checked;
    if (currentFilter === "all") task.classList.remove("hidden");
    else if (currentFilter === "pending")
      task.classList.toggle("hidden", checked);
    else if (currentFilter === "completed")
      task.classList.toggle("hidden", !checked);
  });
}

function updateCounts() {
  const allTasks = document.querySelectorAll(".task");
  const checkedTasks = document.querySelectorAll(".task input:checked");
  const total = allTasks.length;
  const completed = checkedTasks.length;
  document.querySelector(".count-all").textContent = total;
  document.querySelector(".count-pending").textContent = total - completed;
  document.querySelector(".count-completed").textContent = completed;
  document
    .getElementById("emptyState")
    .classList.toggle("visible", total === 0);
}

document.querySelectorAll('.task input[type="checkbox"]').forEach((cb) => {
  cb.addEventListener("change", () => {
    updateCounts();
    filterTasks();
    emptyTasks();
  });
});

document.querySelectorAll(".delete-btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    this.closest(".task").remove();
    updateCounts();
    filterTasks();
    emptyTasks();
  });
});

const inputField = document.querySelector(".task-input");
const addBtn = document.querySelector(".add-task button");
const taskList = document.querySelector(".task-list");

function addNewTask() {
  const text = inputField.value.trim();
  if (!text) return;

  const id = "task-" + Date.now();
  const task = document.createElement("div");
  task.className = "task";
  task.innerHTML = `
    <input type="checkbox" id="${id}">
    <label for="${id}">${text}</label>
    <button class="delete-btn"><i class="fa-regular fa-trash-can"></i></button>
  `;

  task
    .querySelector('input[type="checkbox"]')
    .addEventListener("change", () => {
      updateCounts();
      filterTasks();
    });
  task.querySelector(".delete-btn").addEventListener("click", function () {
    task.remove();
    updateCounts();
    filterTasks();
    emptyTasks();
  });

  taskList.prepend(task);
  inputField.value = "";
  updateCounts();
  filterTasks();
  emptyTasks();
}

addBtn.addEventListener("click", addNewTask);
inputField.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addNewTask();
});

updateCounts();
filterTasks();
emptyTasks();

function emptyTasks() {
  if (!taskList) {
    notask.remove("hidden");
  } else {
    notask.add("hidden");
  }
}
