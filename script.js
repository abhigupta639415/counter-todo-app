// ---------- Saved data ----------
// localStorage can be blocked or full (e.g. some private modes). The app then
// still works, but starts fresh after a refresh.
function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing to do: the data stays in memory until the page is closed.
  }
}

const COUNT_KEY = "counter-todo-app.count";
const TODOS_KEY = "counter-todo-app.todos";

// Ignore anything that isn't in the shape this app saves.
function loadCount() {
  const saved = load(COUNT_KEY);
  return Number.isSafeInteger(saved) ? saved : 0;
}

function loadTodos() {
  const saved = load(TODOS_KEY);
  if (!Array.isArray(saved)) return [];
  return saved
    .filter((todo) => todo && typeof todo.text === "string")
    .map((todo, index) => ({ id: index + 1, text: todo.text, done: todo.done === true }));
}

// ---------- Counter ----------
const countEl = document.getElementById("count");
let count = loadCount();
countEl.textContent = count;

function setCount(value) {
  count = value;
  countEl.textContent = count;
  save(COUNT_KEY, count);
}

document.getElementById("increment").addEventListener("click", () => setCount(count + 1));
document.getElementById("decrement").addEventListener("click", () => setCount(count - 1));
document.getElementById("reset").addEventListener("click", () => setCount(0));

// ---------- To-do list ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const statusEl = document.getElementById("todo-status");

let todos = loadTodos(); // { id, text, done }
let nextId = todos.length + 1;

function setTodos(value) {
  todos = value;
  save(TODOS_KEY, todos);
  render();
}

function addTodo(text) {
  setTodos([...todos, { id: nextId++, text, done: false }]);
}

function toggleTodo(id) {
  setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
  // render() rebuilds the list, so return keyboard focus to the same checkbox.
  list.querySelector(`[data-id="${id}"] input`).focus();
}

function deleteTodo(id) {
  setTodos(todos.filter((todo) => todo.id !== id));
  input.focus();
}

function createTodoItem(todo) {
  const item = document.createElement("li");
  item.dataset.id = todo.id;
  item.classList.toggle("done", todo.done);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.done;
  checkbox.addEventListener("change", () => toggleTodo(todo.id));

  // textContent keeps any HTML typed by the user as plain text.
  const text = document.createElement("span");
  text.textContent = todo.text;

  const label = document.createElement("label");
  label.append(checkbox, text);

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
  deleteButton.addEventListener("click", () => deleteTodo(todo.id));

  item.append(label, deleteButton);
  return item;
}

function render() {
  list.replaceChildren(...todos.map(createTodoItem));
  const done = todos.filter((todo) => todo.done).length;
  statusEl.textContent = todos.length ? `${done} of ${todos.length} done` : "No tasks yet.";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addTodo(text);
  input.value = "";
});

render();
