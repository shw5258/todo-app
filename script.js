const themeToggle = document.getElementById("theme-toggle");
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const themeStorageKey = "todo-theme";

function getThemeLabel(theme) {
  return theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
}

function applyTheme(theme, shouldPersist = false) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = getThemeLabel(theme);
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));

  if (shouldPersist) {
    localStorage.setItem(themeStorageKey, theme);
  }
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  applyTheme(nextTheme, true);
});

applyTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();
  if (!text) {
    return;
  }

  const listItem = document.createElement("li");
  listItem.className = "todo-item";

  const todoText = document.createElement("span");
  todoText.textContent = text;
  todoText.style.cursor = "pointer";

  todoText.addEventListener("click", () => {
    listItem.classList.toggle("completed");
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";

  deleteButton.addEventListener("click", () => {
    listItem.remove();
  });

  listItem.append(todoText, deleteButton);
  todoList.appendChild(listItem);

  todoInput.value = "";
  todoInput.focus();
});
