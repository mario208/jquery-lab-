document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const themeToggle = document.getElementById('themeToggle');

    // Theme Toggle Logic
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });

    // Update Stats
    const updateStatistics = () => {
        const total = taskList.children.length;
        const completed = taskList.querySelectorAll('li.completed').length;
        const active = total - completed;

        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completedTasks').textContent = completed;
        document.getElementById('activeTasks').textContent = active;
    };

    // Create Task Element
    const createTaskElement = (text) => {
        const li = document.createElement('li');
        li.className = 'glass-panel';
        li.draggable = true;

        li.innerHTML = `
            <span class="task-text">${text}</span>
            <div class="action-btns">
                <button class="complete-btn">Done</button>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        // Event Listeners for Buttons
        li.querySelector('.delete-btn').addEventListener('click', () => {
            li.remove();
            updateStatistics();
        });

        li.querySelector('.complete-btn').addEventListener('click', () => {
            li.classList.toggle('completed');
            updateStatistics();
        });

        li.querySelector('.edit-btn').addEventListener('click', () => {
            const span = li.querySelector('.task-text');
            const newText = prompt('Edit Task:', span.textContent);
            if (newText) span.textContent = newText.trim();
        });

        // Native Drag & Drop Listeners
        li.addEventListener('dragstart', () => li.classList.add('dragging'));
        li.addEventListener('dragend', () => li.classList.remove('dragging'));

        return li;
    };

    // Add Task
    addBtn.addEventListener('click', () => {
        const text = taskInput.value.trim();
        if (text) {
            taskList.appendChild(createTaskElement(text));
            taskInput.value = '';
            updateStatistics();
        }
    });

    // Allow adding task with 'Enter' key
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addBtn.click();
    });

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        const searchVal = e.target.value.toLowerCase();
        Array.from(taskList.children).forEach(li => {
            const taskText = li.querySelector('.task-text').textContent.toLowerCase();
            li.style.display = taskText.includes(searchVal) ? 'flex' : 'none';
        });
    });

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const status = e.target.getAttribute('data-filter');
            Array.from(taskList.children).forEach(li => {
                const isCompleted = li.classList.contains('completed');
                if (status === 'all') li.style.display = 'flex';
                else if (status === 'active') li.style.display = !isCompleted ? 'flex' : 'none';
                else if (status === 'completed') li.style.display = isCompleted ? 'flex' : 'none';
            });
        });
    });

    // Native Drag and Drop Sorting container logic
    taskList.addEventListener('dragover', (e) => {
        e.preventDefault();
        const afterElement = getDragAfterElement(taskList, e.clientY);
        const draggable = document.querySelector('.dragging');
        if (afterElement == null) {
            taskList.appendChild(draggable);
        } else {
            taskList.insertBefore(draggable, afterElement);
        }
    });

    function getDragAfterElement(container, y) {
        const draggableElements = [...container.querySelectorAll('li:not(.dragging)')];
        return draggableElements.reduce((closest, child) => {
            const box = child.getBoundingClientRect();
            const offset = y - box.top - box.height / 2;
            if (offset < 0 && offset > closest.offset) {
                return { offset: offset, element: child };
            } else {
                return closest;
            }
        }, { offset: Number.NEGATIVE_INFINITY }).element;
    }
});