let tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];
let editingId = null;

function addTask(title, description, priority, dueDate, status = "fazer") {
    if (editingId) {
        const index = tasks.findIndex(t => t.id === editingId);
        tasks[index] = { id: editingId, title, description, priority, dueDate, status };
        editingId = null;
    } else {
        const task = { id: Date.now(), title, description, priority, dueDate, status };
        tasks.push(task);
    }
    localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
    renderTasks();
}

function renderTasks() {
    document.querySelector("#fazer .divs").innerHTML = "";
    document.querySelector("#progresso .divs").innerHTML = "";
    document.querySelector("#concluido .divs").innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = `task prioridade-${task.priority}`;
        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <small>${task.dueDate}</small>
        `;

        const editBtn = document.createElement("button");
        editBtn.textContent = "Editar";
        editBtn.onclick = () => {
            document.querySelector("#titulo").value = task.title;
            document.querySelector("#descricao").value = task.description;
            document.querySelector("#prioridade").value = task.priority;
            document.querySelector("#data").value = task.dueDate;
            editingId = task.id;
        };
        div.appendChild(editBtn);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Excluir";
        deleteBtn.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
            renderTasks();
        };
        div.appendChild(deleteBtn);

        const moveBtn = document.createElement("button");
        moveBtn.textContent = "Mover";
        moveBtn.onclick = () => {
            task.status = nextStatus(task.status);
            localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
            renderTasks();
        };
        div.appendChild(moveBtn);

        document.querySelector(`#${task.status} .divs`).appendChild(div);
    });
}

function nextStatus(current) {
    if (current === "fazer") return "progresso";
    if (current === "progresso") return "concluido";
    return "concluido";
}
renderTasks();
