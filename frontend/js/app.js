const API_URL = "http://127.0.0.1:5000/tasks";

// Load tasks from database
async function loadTasks() {
    const response = await fetch(API_URL);
    const tasks = await response.json();

    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        document.getElementById("totalCount").textContent = tasks.length;

document.getElementById("completedCount").textContent =
    tasks.filter(task => task.completed).length;

document.getElementById("pendingCount").textContent =
    tasks.filter(task => !task.completed).length;
        div.innerHTML = `
            <h3>${task.name}</h3>
            <p>Priority: ${task.priority}</p>
            <p>Status: ${task.completed ? "Completed" : "Pending"}</p>

            <button onclick="toggleTask(${task.id}, ${!Boolean(task.completed)})">
                ${task.completed ? "Undo" : "Complete"}
            </button>
            <button onclick="deleteTask(${task.id})">
             Delete
            </button>
        `;

        taskList.appendChild(div);
    });
}
// Complete or Undo task
async function toggleTask(taskId, completed) {
    await fetch(`${API_URL}/${taskId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            completed: completed
        })
    });

    loadTasks();
}
// Delete task
async function deleteTask(taskId) {
    const response = await fetch(`${API_URL}/${taskId}`, {
        method: "DELETE"
    });

    if (response.ok) {
        loadTasks();
    }
}
// Add new task
async function addTask() {
    const name = document.getElementById("taskInput").value;
    const priority = document.getElementById("priority").value;

    if (!name.trim()) {
        alert("Please enter a task!");
        return;
    }

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            priority: priority
        })
    });

    if (response.ok) {
        document.getElementById("taskInput").value = "";
        loadTasks();
    }
}

// Add button event
document.getElementById("addTaskBtn").addEventListener("click", addTask);

// Load tasks when page opens
loadTasks();