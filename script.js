const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task Function
function addTask() {
    const text = input.value.trim();
    if (text === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
        <span class="task-text">${text}</span>
        <button class="delete-btn">X</button>
    `;

    // Mark complete
    li.querySelector(".task-text").addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Delete task
    li.querySelector(".delete-btn").addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);
    input.value = "";
}

// Button click
addBtn.addEventListener("click", addTask);

// Press Enter
input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});