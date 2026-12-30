const STORAGE_KEY = "todo-tasks";

const form = document.querySelector("#add-form");
const input = document.querySelector("#new-task");
const list = document.querySelector("#list");
const count = document.querySelector("#count");
const empty = document.querySelector("#empty");
const clearButton = document.querySelector("#clear");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = loadTasks();
let filter = "all";
let editingId = null;

// Read saved tasks. Fall back to an empty list if storage is blocked or damaged.
function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    console.warn("Tasks could not be saved in this browser.");
  }
}

// Save the data, then redraw the screen.
function update() {
  saveTasks();
  render();
}

function makeButton(label, onClick, type = "button") {
  const button = document.createElement("button");
  button.type = type;
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function createTaskItem(task) {
  const item = document.createElement("li");
  item.classList.toggle("done", task.done);

  if (task.id === editingId) {
    item.append(createEditForm(task));
    return item;
  }

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", "Mark complete: " + task.text);
  checkbox.addEventListener("change", () => {
    task.done = checkbox.checked;
    update();
  });

  const text = document.createElement("div");
  text.className = "text";
  const span = document.createElement("span");
  span.textContent = task.text; // textContent prevents HTML injection
  text.append(span);

  const editButton = makeButton("Edit", () => {
    editingId = task.id;
    render();
    const field = list.querySelector(".edit-form input");
    if (field) field.focus();
  });

  const deleteButton = makeButton("Delete", () => {
    tasks = tasks.filter((t) => t.id !== task.id);
    update();
  });

  item.append(checkbox, text, editButton, deleteButton);
  return item;
}

function createEditForm(task) {
  const editForm = document.createElement("form");
  editForm.className = "edit-form";

  const field = document.createElement("input");
  field.type = "text";
  field.value = task.text;
  field.maxLength = 200;
  field.setAttribute("aria-label", "Edit task");

  const cancel = () => {
    editingId = null;
    render();
  };

  field.addEventListener("keydown", (event) => {
    if (event.key === "Escape") cancel();
  });

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = field.value.trim();
    if (!value) return field.focus();
    task.text = value;
    editingId = null;
    update();
  });

  const save = makeButton("Save", () => {}, "submit");
  save.className = "primary";
  editForm.append(field, save, makeButton("Cancel", cancel));
  return editForm;
}

function render() {
  const visible = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "completed") return task.done;
    return true;
  });

  list.replaceChildren(...visible.map(createTaskItem));

  const left = tasks.filter((task) => !task.done).length;
  count.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;

  const messages = {
    all: "No tasks yet. Add your first one above.",
    active: "No active tasks.",
    completed: "No completed tasks yet.",
  };
  empty.textContent = messages[filter];
  empty.hidden = visible.length > 0;
  clearButton.hidden = !tasks.some((task) => task.done);

  filterButtons.forEach((button) => {
    const selected = button.dataset.filter === filter;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", selected);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return input.focus();
  tasks.push({ id: Date.now(), text, done: false });
  input.value = "";
  if (filter === "completed") filter = "all";
  update();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filter = button.dataset.filter;
    editingId = null;
    render();
  });
});

clearButton.addEventListener("click", () => {
  tasks = tasks.filter((task) => !task.done);
  update();
});

render();
