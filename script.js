
document.addEventListener('DOMContentLoaded', ()=>{


const todoInput = document.getElementById("todo-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");


let tasks = JSON.parse(localStorage.getItem('tasks')) || []; // Array me localStorage se tasks load karne ke liye

tasks.forEach(element => {
    renderTasks(element);
});

// Function to render tasks

addTaskBtn.addEventListener('click', (event)=>{
    const taskText = todoInput.value.trim();
    if(taskText === '') {
        return;
    }
    const newTask = {
        id : Date.now(),
        text : taskText,
        completed : false
    };
    tasks.push(newTask);
    saveTasks(); // Save tasks to localStorage
    renderTasks(newTask);
    console.log(tasks);
    todoInput.value = ''; // Clear input field
});

// renderTasks function

function renderTasks(task){
   const li = document.createElement('li')
   li.setAttribute('data-id', task.id);
   if(task.completed){
       li.classList.add('completed');
   }
   li.innerHTML = `
   <span>${task.text}</span>
   <button class="delete-btn">Delete</button>`;

   li.addEventListener('click', (event)=>{
    if (event.target.tagName === 'BUTTON') return; // Ignore clicks on delete button
    task.completed = !task.completed;
    li.classList.toggle('completed');
    saveTasks();
   })
   li.querySelector('button').addEventListener('click', (event)=>{
        event.stopPropagation(); // Prevent triggering the li click event
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        li.remove(); // Remove element from DOM immediately
})

    taskList.appendChild(li);
}


// Function to save tasks to localStorage
function saveTasks(){
    localStorage.setItem('tasks', JSON.stringify(tasks));
}








})