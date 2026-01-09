// Temporary Storage for Todo Items
let todos = [];
let currentFilter = 'ALL';
let editId = null;

// Initialize Lucide Icons on Load
window.onload = () => {
    lucide.createIcons();
    render();
};

// Function to Add or Update Todo Item
function addOrUpdateTodo() {
    const taskInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('todo-date');

    if (taskInput.value.trim() === "" || dateInput.value === "") {
        alert("Please fill in the task and date!");
        return;
    }

    if (editId !== null) {
        // Update existing todo
        if (confirm("Are you sure you want to update this task?")) {
            todos = todos.map(t => t.id === editId ? { ...t, task: taskInput.value, date: dateInput.value } : t);
            editId = null;
            document.getElementById('submit-btn').innerHTML = '<i data-lucide="plus"></i>';
        }
    } else {
        // Add new todo
        if (confirm("Add this new task to the list?")) {
            todos.push({
                id: Date.now(),
                task: taskInput.value,
                date: dateInput.value,
                completed: false
            });
        }
    }

    // Clear input fields
    taskInput.value = '';
    dateInput.value = '';
    render();
}

// Function to Prepare Todo for Editing
function prepareEdit(id) {
    const item = todos.find(t => t.id === id);
    document.getElementById('todo-input').value = item.task;
    document.getElementById('todo-date').value = item.date;
    editId = id;
    document.getElementById('submit-btn').innerHTML = '<i data-lucide="check"></i>';
    lucide.createIcons();
}

// Function to Toggle Completion Status
function toggleStatus(id) {
    const item = todos.find(t => t.id === id);
    const nextStatus = !item.completed ? "DONE" : "PENDING";
    
    if (confirm(`Change status to ${nextStatus}?`)) {
        todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
        render();
    }
}

// Function to Delete a Single Todo Item
function deleteTodo(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        todos = todos.filter(t => t.id !== id);
        render();
    }
}

// Function to Remove All Todo Items
function removeAllTodo() {
    if (todos.length === 0) return alert("The list is already empty.");
    
    if (confirm("WARNING! Are you sure you want to clear ALL tasks?")) {
        todos = [];
        render();
    }
}

// Function to Filter Todo Items
function filterTasks(val) {
    currentFilter = val;
    render();
}

// Function to render todo items to the DOM
function render() {
    const list = document.getElementById('todo-list');
    list.innerHTML = '';

    let filtered = todos;
    if (currentFilter === 'PENDING') filtered = todos.filter(t => !t.completed);
    if (currentFilter === 'DONE') filtered = todos.filter(t => t.completed);

    if (filtered.length === 0) {
        list.innerHTML = `<tr><td colspan="4" class="text-center p-10 text-gray-200">No Tasks Found</td></tr>`;
    } else {
        filtered.forEach(item => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="text-left pl-10 text-white max-w-[250px] break-words ${item.completed ? 'line-through text-gray-300 italic opacity-50' : ''}">${item.task}</td>
                <td class="text-xs text-gray-300 text-center">${item.date}</td>
                <td class="text-center">
                    <span onclick="toggleStatus(${item.id})" class="badge ${item.completed ? 'badge-done' : 'badge-pending'}">
                        ${item.completed ? 'DONE' : 'PENDING'}
                    </span>
                </td>
                <td class="text-center">
                    <div class="flex justify-center gap-4">
                        <button onclick="prepareEdit(${item.id})" class="text-blue-400">
                            <i data-lucide="pencil" class="w-4 h-4"></i>
                        </button>
                        <button onclick="deleteTodo(${item.id})" class="text-red-500">
                             <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </td>
            `;
            list.appendChild(row);
        });
    }
    lucide.createIcons();
}