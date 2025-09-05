 function addTask() {
      const taskInput = document.getElementById("taskInput");
      const taskText = taskInput.value.trim();

      if (taskText === "") return;

      const li = document.createElement("li");

      
      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = taskText;

      
      span.onclick = () => {
        li.classList.toggle("completed");
      };

      
      const btnGroup = document.createElement("div");
      btnGroup.className = "btn-group";

      
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "X";
      deleteBtn.className = "btn-small delete-btn";
      deleteBtn.onclick = (e) => {
        e.stopPropagation();
        li.remove();
      };

      
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "btn-small edit-btn";
      editBtn.onclick = (e) => {
        e.stopPropagation();
        const newText = prompt("Edit your task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
          span.textContent = newText.trim();
        }
      };

      btnGroup.appendChild(editBtn);
      btnGroup.appendChild(deleteBtn);

      li.appendChild(span);
      li.appendChild(btnGroup);

      document.getElementById("taskList").appendChild(li);
      taskInput.value = "";
    }

    
    document.getElementById("taskInput").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        addTask();
      }
    });