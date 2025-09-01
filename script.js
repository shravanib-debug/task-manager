const modeToggle = document.getElementById("modeToggle");

modeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});
// DOM Elements
// DOM Elements
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const heading = document.querySelector('.heading');

// Load tasks from local storage on page load
document.addEventListener('DOMContentLoaded', loadTasks);

// Add Task event
addBtn.addEventListener('click', () => {
  const task = taskInput.value.trim();
  if (task !== '') {
    addTask(task);
    saveTask(task);
    taskInput.value = '';
  }
});

// Add Task to DOM
function addTask(taskText) {
  const li = document.createElement('li');
  li.textContent = taskText;
  li.classList.add('task-item');

  const delBtn = document.createElement('button');
  delBtn.textContent = '❌';
  delBtn.classList.add('delete-btn');
  delBtn.setAttribute('type', 'button'); // Prevent form submission
  delBtn.onclick = () => {
    li.remove();
    deleteTask(taskText);
  };

  li.appendChild(delBtn);
  taskList.appendChild(li);
}

// Save to localStorage
function saveTask(task) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push(task);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => addTask(task));
}

// Delete task from localStorage
function deleteTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks = tasks.filter(task => task !== taskText);
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
