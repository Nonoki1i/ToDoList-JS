document.addEventListener('DOMContentLoaded', function() {
 const todoInput = document.getElementById('todoInput');
 const addButton = document.querySelector('.todoinput button');
 const todoList = document.querySelector('.todolist');

 loadTasks();

 addButton.addEventListener('click', addTask);

 todoInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
   addTask();
  }
 });

 function addTask() {
  const taskText = todoInput.value.trim();

  if (taskText === '') {
   alert('Пожалуйста, введите текст задачи');
   return;
  }

  const taskItem = createTaskElement(taskText);

  todoList.appendChild(taskItem);

  todoInput.value = '';

  saveTasks();
 }

 function createTaskElement(text) {
  const li = document.createElement('li');
  li.className = 'todoitem';

  const span = document.createElement('span');
  span.textContent = text;

  const deleteButton = document.createElement('button');
  deleteButton.textContent = 'Удалить';
  deleteButton.addEventListener('click', function() {
   li.remove();
   saveTasks();
  });

  span.addEventListener('click', function() {
   span.classList.toggle('completed');
   saveTasks();
  });

  li.appendChild(span);
  li.appendChild(deleteButton);

  return li;
 }

 function saveTasks() {
  const tasks = [];
  const taskItems = document.querySelectorAll('.todoitem');

  taskItems.forEach(item => {
   const text = item.querySelector('span').textContent;
   const completed = item.querySelector('span').classList.contains('completed');
   tasks.push({ text, completed });
  });

  localStorage.setItem('todoTasks', JSON.stringify(tasks));
 }

 function loadTasks() {
  const savedTasks = localStorage.getItem('todoTasks');

  if (savedTasks) {
   const tasks = JSON.parse(savedTasks);

   tasks.forEach(task => {
    const taskItem = createTaskElement(task.text);
    if (task.completed) {
     taskItem.querySelector('span').classList.add('completed');
    }
    todoList.appendChild(taskItem);
   });
  }
 }
});