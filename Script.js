document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("addBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    // Carregar tarefas salvas
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    // Renderizar tarefas
    function renderTasks() {
        taskList.innerHTML = "";
        tasks.forEach((task, index) => {
            const li = document.createElement("li");
            li.textContent = task.text;

            if (task.completed) li.classList.add("completed");

            // Marcar como concluída
            li.addEventListener("click", () => {
                tasks[index].completed = !tasks[index].completed;
                saveTasks();
                renderTasks();
            });

            // Botão excluir
            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "X";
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

    // Salvar no localStorage
    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }

    // Adicionar nova tarefa
    addBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") return alert("Digite uma tarefa!");

        tasks.push({ text: taskText, completed: false });
        saveTasks();
        renderTasks();
        taskInput.value = "";
    });

    // Enter para adicionar
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addBtn.click();
    });

    renderTasks(); // Mostra tarefas salvas
});