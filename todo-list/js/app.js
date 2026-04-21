// Elementos
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const errorMsg = document.getElementById("errorMsg");
const pendingCount = document.getElementById("pendingCount");

// Evento principal
taskForm.addEventListener("submit", function (e) {
    e.preventDefault(); // 🚫 evita recargar

    const text = taskInput.value.trim();

    // ✅ Validación visible
    if (text === "") {
        errorMsg.textContent = "No puedes agregar una tarea vacía";
        return;
    }

    errorMsg.textContent = "";

    addTask(text);
    taskInput.value = "";

    updatePendingCount();
});

// Crear tarea
function addTask(text) {
    const li = document.createElement("li");
    li.classList.add("pending");

    const span = document.createElement("span");
    span.textContent = text;

    const actions = document.createElement("div");
    actions.classList.add("actions");

    // ✔ Completar
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.addEventListener("click", function () {
        li.classList.toggle("completed");
        li.classList.toggle("pending");
        updatePendingCount();
    });

    // ❌ Eliminar
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.classList.add("delete");
    deleteBtn.addEventListener("click", function () {
        li.remove();
        updatePendingCount();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);
}

// 🔢 Contador de pendientes
function updatePendingCount() {
    const pendingTasks = document.querySelectorAll(".pending").length;
    pendingCount.textContent = "Tareas pendientes: " + pendingTasks;
}