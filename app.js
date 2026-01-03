let btn = document.querySelector(".add");

btn.addEventListener("click", () => {
    let task = document.querySelector("input").value;
    let newTask = document.createElement("div");

    newTask.innerHTML = `${task} <button class="cut"><i class="fa-solid fa-x"></i></button>`;
    newTask.classList.add("task");

    document.querySelector(".task-box").append(newTask);
    document.querySelector("input").value = ""
});

let taskbox = document.querySelector(".task-box");
taskbox.addEventListener("click", (e) => {
    e.target.closest(".task").remove();
});