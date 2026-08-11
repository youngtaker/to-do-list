// ---------- State ----------
let tasks = [];

let currentFilter = "all";

// ---------- DOM references ----------
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterBtns = document.querySelectorAll(".filter-btn");

// ---------- Render ----------
function renderTasks() {
  taskList.innerHTML = "";

  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    return true; // "all"
  });

  visibleTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;

    li.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
      <span class="task-text ${task.completed ? "completed" : ""}">${task.text}</span>
      <button class="edit-btn">✏️</button>
      <button class="delete-btn">🗑️</button>
    `;

    taskList.appendChild(li);
  });

  const remaining = tasks.filter(t => !t.completed).length;
  taskCount.textContent = `${remaining} tasks left`;
}

// ---------- Add task ----------
function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  tasks.push({
    id: Date.now(), // simple unique id
    text: text,
    completed: false
  });

  taskInput.value = "";
  renderTasks();
}

addBtn.addEventListener("click", addTask);

// Let pressing Enter add the task too
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

// ---------- Handle clicks inside the task list (checkbox, edit, delete) ----------
taskList.addEventListener("click", (e) => {
  const li = e.target.closest(".task-item");
  if (!li) return;

  const id = Number(li.dataset.id);
  const task = tasks.find(t => t.id === id);

  // Toggle complete
  if (e.target.classList.contains("task-checkbox")) {
    task.completed = e.target.checked;
    renderTasks();
  }

  // Delete
  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
  }

  // Edit (rewrite)
  if (e.target.classList.contains("edit-btn")) {
    const newText = prompt("Edit task:", task.text);
    if (newText !== null && newText.trim() !== "") {
      task.text = newText.trim();
      renderTasks();
    }
  }
});

// ---------- Filters ----------
filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// ---------- Initial render ----------
renderTasks();