const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const API = "/api/tasks";

// Fetch and display tasks
async function fetchTasks() {

    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Unable to fetch tasks");
        }

        const tasks = await response.json();

        displayTasks(tasks);

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Display tasks dynamically
function displayTasks(tasks) {

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const item = document.createElement("div");
        item.className = "task-item";

        const title = document.createElement("span");
        title.textContent = task.title;

        if (task.completed) {
            title.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "actions";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";

        completeBtn.addEventListener("click", () => {
            updateTask(task.id, {
                completed: !task.completed
            });
        });

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", async () => {

            const newTitle = prompt("Enter updated task:", task.title);

            if (newTitle === null) return;

            if (!newTitle.trim()) {
                showMessage("Task cannot be empty", true);
                return;
            }

            await updateTask(task.id, {
                title: newTitle.trim()
            });
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        actions.append(completeBtn, editBtn, deleteBtn);

        item.append(title, actions);

        taskList.appendChild(item);

    });

    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.completed).length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => !task.completed).length;
}

// Add task - POST
taskForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (!title) {
        showMessage("Please enter a task", true);
        return;
    }

    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ title })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        taskInput.value = "";

        showMessage("Task added successfully!");

        fetchTasks();

    } catch (error) {
        showMessage(error.message, true);
    }

});

// Update task - PUT
async function updateTask(id, data) {

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage("Task updated successfully!");

        fetchTasks();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Delete task - DELETE
async function deleteTask(id) {

    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        showMessage("Task deleted successfully!");

        fetchTasks();

    } catch (error) {
        showMessage(error.message, true);
    }
}

// Show messages
function showMessage(text, isError = false) {

    const status = document.getElementById("statusMessage");

    status.textContent = text;
    status.style.color = isError ? "red" : "green";

}

// Load tasks when page opens
fetchTasks();