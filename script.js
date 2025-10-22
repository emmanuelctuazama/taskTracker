const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const inputError = document.getElementById("inputWarning")
document.getElementById("addTaskBtn").onclick=addTask;
 
function addTask() {
    const newTask = taskInput.value.trim()
    if(!taskInput.value.trim()){
        // Give Warning about Input Area being Empty and Change the Color to Red
        inputError.textContent = "Input area is empty!"
        document.getElementById("addTaskBtn").style.cursor="not-allowed";
        document.getElementById("addTaskBtn").style.backgroundColor="red";

        // Change back to Normal if Input contains a value now
        taskInput.addEventListener("keypress", () => {
        document.getElementById("addTaskBtn").style.backgroundColor="#2c7be5";
        document.getElementById("addTaskBtn").style.cursor="pointer";
        inputError.textContent = ""
    })
        // document.getElementById("addTaskBtn").disabled()
        return
    }
    // taskList.innerHTML = taskInput.value;
    taskInput.value = "";

    // Empty Input text if TaskInput contains value
    // inputError.innerHTML = ""

    // add task  to List
    const taskTodo = document.createElement("div");
    taskTodo.className = "task-todo";
    taskTodo.textContent = newTask;
    taskList.appendChild(taskTodo);

    // create Edit and Delete container
    const editContainer = document.createElement("div")
    editContainer.className = "edit-container";
    taskList.appendChild(editContainer)
    
    // create Edit button
    const editBtn = document.createElement("button");
    editBtn.className = "edit-btn";
    editBtn.textContent = "EDIT";

    // create Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "DELETE";

    // append Edit and Delete button to container
    editContainer.appendChild(editBtn);
    editContainer.appendChild(deleteBtn);

    // Edit button activation
    editBtn.addEventListener("click", () => {
        const newEdit = prompt("Edit your task:",);
        if (newEdit !== null) {
            const trimmed = newEdit.trim();
            if (trimmed !== "") {
                taskTodo.textContent = newEdit
            }
        }
    })

    // Delete Button Activation
    deleteBtn.addEventListener("click", () => {
        taskList.removeChild(taskTodo);
        taskList.removeChild(editContainer);
    })

    // Make Delete key to delete task too
    deleteBtn.addEventListener("keydown", function (event) {
        if (event.key === "Delete") {
        deleteBtn.addEventListener("click", () => {
        taskList.removeChild(taskTodo);
        taskList.removeChild(editContainer);
        });
        }
    });
    
}

// Make Enter key to add task too
    taskInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
        addTask();
        }
    });

