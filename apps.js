/* ========== GLOBAL VARIABLES: GET ELEMENTS ========== */

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

/* ========== LOAD TASKS FROM LOCAL STORAGE ========== */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* ========== INITIALIZATION ========== */

document.addEventListener("DOMContentLoaded", async () => {

    renderTasks();

    await getTasks();

});

/* ========== CREATE TASK ========== */

taskForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const taskName = taskInput.value.trim();

    if (!taskName) {

        showMessage("Task cannot be empty");

        return;

    }

    const task = {
        id: Date.now(),
        name: taskName
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    await createTask(task);

    taskInput.value = "";

});

/* ========== RENDER TASKS ========== */

function renderTasks() {

    taskList.innerHTML = "";

    tasks.forEach((task) => {

        const li = document.createElement("li");

        /* ----- Task Text ----- */

        const taskText = document.createElement("span");

        taskText.classList.add("task-text");

        taskText.textContent = task.name;

        /* ----- Edit Button ----- */

        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.addEventListener("click", () => {

            editTask(task.id);

        });

        /* ----- Delete Button ----- */

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            deleteTask(task.id);

        });

        /* ----- Button Container ----- */

        const buttonContainer = document.createElement("div");

        buttonContainer.classList.add("button-container");

        buttonContainer.appendChild(editButton);

        buttonContainer.appendChild(deleteButton);

        /* ----- Add Elements To LI ----- */

        li.appendChild(taskText);

        li.appendChild(buttonContainer);

        /* ----- Add LI To UL ----- */

        taskList.appendChild(li);

    });

}

/* ========== EDIT TASK ========== */

async function editTask(id) {

    const task = tasks.find(task => task.id === id);

    const updatedName = prompt(
        "Enter the new task name:",
        task.name
    );

    if (!updatedName || !updatedName.trim()) {

        showMessage("Invalid task name");

        return;

    }

    task.name = updatedName.trim();

    saveTasks();

    renderTasks();

    await updateTask(id, task);

}

/* ========== DELETE TASK ========== */

async function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();

    renderTasks();

    await deleteTaskAPI(id);

}

/* ========== LOCAL STORAGE ========== */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

/* ========== USER MESSAGES ========== */

function showMessage(message) {

    alert(message);

}

/* ========== API URL ========== */

const API_URL = "http://localhost:3000/tasks";

/* ========== GET TASKS ========== */

async function getTasks() {

    try {

        const response = await fetch(API_URL);

        const data = await response.json();

        console.log("GET:", data);

    } catch (error) {

        console.error("GET Error:", error);

    }

}

/* ========== POST TASK ========== */

async function createTask(task) {

    try {

        await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });

        alert("Task created successfully!");

    } catch (error) {

        console.error("POST Error:", error);

        alert("Error creating task");

    }

}

/* ========== PUT TASK ========== */

async function updateTask(id, task) {

    try {

        await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });

        alert("Task updated successfully!");

    } catch (error) {

        console.error("PUT Error:", error);

        alert("Error updating task");

    }

}

/* ========== DELETE TASK API ========== */

async function deleteTaskAPI(id) {

    try {

        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        alert("Task deleted successfully!");

    } catch (error) {

        console.error("DELETE Error:", error);

        alert("Error deleting task");

    }

}