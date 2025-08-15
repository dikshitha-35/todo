const btn = document.getElementById('btn');
const input = document.getElementById('info');
const ul = document.getElementById('taskList');

// Get logged-in user
const currentUser = JSON.parse(localStorage.getItem('currentUser'));
if (!currentUser) {
    alert("Please login first!");
    window.location.href = "login.html";
}

let tasks = JSON.parse(localStorage.getItem(`${currentUser.email}_tasks`) || "[]");

// Load existing tasks
tasks.forEach(task => addTaskToDOM(task.text, task.done));

btn.addEventListener('click', (e) => {
    e.preventDefault();
    const taskText = input.value.trim();
    if (!taskText) return;

    addTaskToDOM(taskText, false);
    tasks.push({ text: taskText, done: false });
    localStorage.setItem(`${currentUser.email}_tasks`, JSON.stringify(tasks));
    input.value = '';
});

function addTaskToDOM(text, done) {
    const li = document.createElement('li');
    li.textContent = text;

    if (done) li.style.textDecoration = "line-through";

    const doneBtn = document.createElement('button');
    doneBtn.textContent = "Done";
    doneBtn.addEventListener('click', () => {
        li.style.textDecoration = "line-through";
        updateTaskStatus(text, true);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener('click', () => {
        li.remove();
        removeTask(text);
    });

    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    ul.appendChild(li);
}

function updateTaskStatus(text, done) {
    tasks = tasks.map(t => t.text === text ? { ...t, done } : t);
    localStorage.setItem(`${currentUser.email}_tasks`, JSON.stringify(tasks));
}

function removeTask(text) {
    tasks = tasks.filter(t => t.text !== text);
    localStorage.setItem(`${currentUser.email}_tasks`, JSON.stringify(tasks));
}
