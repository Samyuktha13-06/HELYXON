const taskInput = document.getElementById('new-task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');

// Load tasks from localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks.forEach(task => {
        const taskEl = createTaskElement(task.text, task.completed);
        taskList.appendChild(taskEl);
    });
}

// Save tasks to localStorage
function saveTasks() {
    const tasks = [];
    document.querySelectorAll('.task-item').forEach(li => {
        const span = li.querySelector('.task-text');
        tasks.push({
            text: span.textContent,
            completed: span.classList.contains('completed')
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function createTaskElement(taskText, completed = false) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.textContent = taskText;
    span.className = 'task-text';
    if (completed) {
        span.classList.add('completed');
    }

    // Mark as done on click
    span.addEventListener('click', () => {
        span.classList.toggle('completed');
        saveTasks();
    });

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
        li.remove();
        saveTasks();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    return li;
}

addTaskButton.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText) {
        const taskEl = createTaskElement(taskText);
        taskList.appendChild(taskEl);
        taskInput.value = '';
        taskInput.focus();
        saveTasks();
    }
});

taskInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addTaskButton.click();
    }
});

// Load tasks on page load
window.addEventListener('DOMContentLoaded', loadTasks);
