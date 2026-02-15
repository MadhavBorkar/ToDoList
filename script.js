const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const addBtn = document.getElementById("addBtn");

const todayList = document.getElementById("todayList");
const futureList = document.getElementById("futureList");
const completedList = document.getElementById("completedList");

const todayHead = document.getElementById("todayHead");
const futureHead = document.getElementById("futureHead");
const completedHead = document.getElementById("completedHead");

let tasks = [];

addBtn.addEventListener("click", function () {

  if (taskInput.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    name: taskInput.value.trim(),
    date: taskDate.value,
    priority: taskPriority.value,
    completed: false
  };

  tasks.push(task);

  taskInput.value = "";
  taskDate.value = "";

  displayTasks();
});


function displayTasks() {

  todayList.innerHTML = "";
  futureList.innerHTML = "";
  completedList.innerHTML = "";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  tasks.forEach((task, index) => {

    const row = document.createElement("tr");

    // Task Name
    const nameCell = document.createElement("td");
    nameCell.className = "task-name";
    nameCell.innerText = task.name;

    // Date
    const dateCell = document.createElement("td");
    dateCell.innerText = task.date || "No date";

    // Priority
    const priorityCell = document.createElement("td");
    priorityCell.innerText = task.priority;

    // Actions
    const actionCell = document.createElement("td");

    if (!task.completed) {
      const completeBtn = document.createElement("button");
      completeBtn.innerText = "Complete";
      completeBtn.className = "completeBtn";

      completeBtn.onclick = function () {
        tasks[index].completed = true;
        displayTasks();
      };

      actionCell.appendChild(completeBtn);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "deleteBtn";

    deleteBtn.onclick = function () {
      tasks.splice(index, 1);
      displayTasks();
    };

    actionCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(dateCell);
    row.appendChild(priorityCell);
    row.appendChild(actionCell);

    // Date Logic
    if (task.completed) {
      completedList.appendChild(row);
    } 
    else if (task.date) {

      const taskDateObj = new Date(task.date);
      taskDateObj.setHours(0, 0, 0, 0);

      if (taskDateObj.getTime() === today.getTime()) {
        todayList.appendChild(row);
      } 
      else if (taskDateObj > today) {
        futureList.appendChild(row);
      } 
      else {
        todayList.appendChild(row);
      }
    } 
    else {
      todayList.appendChild(row);
    }

  });

  // ===== Header Visibility Control =====
  todayHead.style.display =
    todayList.children.length > 0 ? "table-header-group" : "none";

  futureHead.style.display =
    futureList.children.length > 0 ? "table-header-group" : "none";

  completedHead.style.display =
    completedList.children.length > 0 ? "table-header-group" : "none";
}
