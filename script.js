
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// load tasks on start
window.onload = function () {
  renderTasks();
};

function addTask() {
  let input = document.getElementById("taskInput");
  let task = input.value;

  if (task === "") return;

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  input.value = "";

  renderTasks();
}

function renderTasks() {
  let list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;

    span.onclick = function () {
      span.style.textDecoration =
        span.style.textDecoration === "line-through" ? "none" : "line-through";
    };

    let btn = document.createElement("button");
    btn.innerText = "❌";

    btn.onclick = function () {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    };

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
  let count = tasks.length;
  document.getElementById("counter").innerText=count===1 ? "1 task": count + "tasks";
}