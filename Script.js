document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.getElementById("addBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    // Adicionar tarefa
    addBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();
        if (taskText === "") return alert("Digite uma tarefa!");

        const li = document.createElement("li");
        li.textContent = taskText;

        // Marcar como concluída ao clicar
        li.addEventListener("click", () => {
            li.classList.toggle("completed");
        });

        // Botão de excluir
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation(); // Evita marcar como concluído
            li.remove();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        taskInput.value = "";
    });

    // Permitir "Enter" para adicionar
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") addBtn.click();
    });
});
