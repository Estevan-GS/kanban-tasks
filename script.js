var tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];
var editingId = null;

function addTask(title, description, priority, dueDate, status = "fazer") {
    if (editingId) {
        for (var i = 0; i < tasks.length; i++) {
            if (tasks[i].id === editingId) {
                tasks[i] = {
                    id: editingId, title, description, priority, dueDate, status
                }
                break;
            }
        }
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

    for (var i = 0; i < tasks.length; i++) {
        var task = tasks[i];
        const div = document.createElement("div");
        div.className = `task prioridade-${task.priority}`;

        var content = document.createElement("div");
        content.className = "task-content";

        var h3 = document.createElement("h3");
        h3.textContent = task.title;
        content.appendChild(h3);

        var p = document.createElement("p");
        p.textContent = task.description;
        content.appendChild(p);

        var small = document.createElement("small");
        small.textContent = task.dueDate;
        content.appendChild(small);

        div.appendChild(content);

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

        var btnConteiner = document.createElement("div");
        btnConteiner.className = "btn-conteiner";

        btnConteiner.appendChild(editBtn);
        btnConteiner.appendChild(deleteBtn);
        btnConteiner.appendChild(moveBtn);

        div.appendChild(btnConteiner);
    };
}

function nextStatus(current) {
    if (current === "fazer") return "progresso";
    if (current === "progresso") return "concluido";
    return "concluido";
}
renderTasks();
