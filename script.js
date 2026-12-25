// ---------- Counter ----------
const countEl = document.getElementById("count");
let count = 0;

function setCount(value) {
  count = value;
  countEl.textContent = count;
}

document.getElementById("increment").addEventListener("click", () => setCount(count + 1));
document.getElementById("decrement").addEventListener("click", () => setCount(count - 1));
document.getElementById("reset").addEventListener("click", () => setCount(0));

// ---------- To-do list ----------
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const statusEl = document.getElementById("todo-status");

let todos = []; // { id, text, done }
let nextId = 1;

function addTodo(text) {
  todos.push({ id: nextId++, text, done: false });
  render();
}

function toggleTodo(id) {
  todos = todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
  render();
  // render() rebuilds the list, so return keyboard focus to the same checkbox.
  list.querySelector(`[data-id="${id}"] input`).focus();
}

function deleteTodo(id) {
  todos = todos.filter((todo) => todo.id !== id);
  render();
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
