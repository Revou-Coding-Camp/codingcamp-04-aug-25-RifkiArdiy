let todoList = [];

function validateForm() {
    const todoInput = document.getElementById('todo-input').value.trim();
    const dateInput = document.getElementById('date-input').value;

    if (!todoInput || !dateInput) {
        alert('Please fill in all fields');
        return;
    }

    addTodoItem(todoInput, dateInput);

    document.getElementById('todo-input').value = '';
    document.getElementById('date-input').value = '';
}

function addTodoItem(todo, date) {
    const todoItem = {
        id: Date.now(),
        todo: todo,
        date: date
    };
    todoList.push(todoItem);
    renderTodoList(todoList);
}

function renderTodoList(list) {
    const todoListContainer = document.getElementById('todo-list');
    todoListContainer.innerHTML = '';

    if (list.length === 0) {
        todoListContainer.innerHTML = `<p class="text-center text-gray-400">No task found</p>`;
        return;
    }

    list.forEach(item => {
        const todoElement = document.createElement('div');
        todoElement.className = "flex justify-between items-center bg-gray-700 p-3 rounded";
        todoElement.innerHTML = `
            <div>
                <p class="font-semibold">${item.todo}</p>
                <p class="text-sm text-gray-400">${item.date}</p>
            </div>
            <button onclick="deleteTodoItem(${item.id})" class="bg-red-500 hover:bg-red-600 px-2 py-1 rounded text-sm">Delete</button>
        `;
        todoListContainer.appendChild(todoElement);
    });
}

function deleteTodoItem(id) {
    todoList = todoList.filter(item => item.id !== id);
    renderTodoList(todoList);
}

function deleteAllTodos() {
    if (confirm('Are you sure you want to delete all tasks?')) {
        todoList = [];
        renderTodoList(todoList);
    }
}

function filterTodosToday() {
    const today = new Date().toISOString().split('T')[0]; // format YYYY-MM-DD
    const filtered = todoList.filter(item => item.date === today);
    renderTodoList(filtered);
}
