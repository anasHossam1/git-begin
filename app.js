const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
    const taskText = taskInput.value;
    
    if (taskText !== "") {
        addTask(taskText);
        taskInput.value = "";
    }
});

function addTask(text) {
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn" onclick="this.parentElement.remove()">Delete</button>
    `;
    taskList.appendChild(li);
}