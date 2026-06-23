const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const todoList = document.getElementById("todoList");

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const label = document.createElement("label");
  label.className = "todo-item";

  label.innerHTML = `
    <input type="checkbox" />
    <span class="checkmark"></span>
    <span class="text">${taskText}</span>
    <span class="delete" style="margin-left:auto; cursor:pointer; color:red; font-size:18px;">✖</span>
  `;

  // Delete task
  label.querySelector(".delete").addEventListener("click", function () {
    label.remove();
  });

  todoList.appendChild(label);
  taskInput.value = "";
}
