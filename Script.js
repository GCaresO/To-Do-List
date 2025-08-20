document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("addBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");
    const filterButtons = document.querySelectorAll("[data-filter]");

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let currentFilter = "all";

    function renderTasks() {
        taskList.innerHTML = "";
        tasks
            .filter(task => {
                if (currentFilter === "pending") return !task.completed;
                if (currentFilter === "completed") return task.completed;
                return true;
            })
            .forEach((task, index) => {
                const li = document.createElement("li");
                li.className = `list-group-item d-flex justify-content-between align-items-center ${task.completed ? "completed" : ""}`;
                li.textContent = task.text;

                li.addEventListener("click", () => {
                    tasks[index].completed = !tasks[index].completed;
                    saveTasks();
                    renderTasks();
                });

                const deleteBtn = document.createElement("button");
                deleteBtn.innerHTML = "🗑";
                deleteBtn.classList.add("delete-btn");
                deleteBtn.addEventListener("click", (e) => {
                    e.stopPropagation();
                    tasks.splice(index, 1);
                    saveTasks();
                    renderTasks();
                });

                li.appendChild(deleteBtn);
                taskList.appendChild(li);
            });
    }

    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    addBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (!taskText) return alert("Digite uma tarefa!");
        tasks.push({ text: taskText, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = "";
    });

    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addBtn.click();
    });

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentFilter = btn.dataset.filter;
            renderTasks();
        });
    });

    renderTasks();
});