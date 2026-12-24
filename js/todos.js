import { getTodos } from "./api.js";

const todosSection = document.querySelector("#todos-section")
const todosContainer = document.querySelector(".todos-container")
const completedCount = document.querySelector("#completed-count")
const pendingCount = document.querySelector("#pending-count")
const filterButtons = document.querySelectorAll(".todo-filter")
const totalCount = document.querySelector("#total-count")

const todosStatus = document.querySelector("#todos-status")


// displaying todos
function displayTodos(todosToDisplay) {
    if (todosToDisplay.length === 0) {
    todosContainer.innerHTML = "<p>No todos found.</p>";
    return;
}

    const todosHTML = todosToDisplay.map(function(todo) {
        return `
            <article class="todo-card">
                <h3>${todo.title}</h3>
                <p class="${todo.completed ? "completed-status" : "pending-status"}">
    Status: ${todo.completed ? "Completed" : "Pending"}
</p>
                
            </article>
        `;
    });

    todosContainer.innerHTML = todosHTML.join("");
}








// main function
async function loadTodos(){
    try {
    todosStatus.textContent = "Loading todos..."
    const todos = await getTodos();
    todosStatus.textContent = ""
    const completedTodos = todos.filter(todo => todo.completed)
    const pendingTodos = todos.filter(todo => !todo.completed)
    totalCount.textContent = todos.length


    completedCount.textContent = completedTodos.length;
    pendingCount.textContent = pendingTodos.length
   
//    using let for filters becuase it's going to change with each tie clicking
let filteredTodos = todos
displayTodos(filteredTodos)
// filtering todos
filterButtons.forEach(function(button){
    button.addEventListener("click", function(){
        const selectedFilter = button.dataset.filter

        // removing active from all buttons 
          filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });


        // adding active to the clicked button
        button.classList.add("active")


        if(selectedFilter === "completed"){
            filteredTodos = todos.filter(todo => todo.completed)

        }
        else if(selectedFilter === "pending"){
            filteredTodos = todos.filter(todo => !todo.completed)
        }
        else {
            filteredTodos = todos
        }

        displayTodos(filteredTodos);
    })
})
} catch (error) {
console.error("Couldn't load todos:", error);
todosStatus.textContent = "Failed to load todos. Please try again.";
}













    
}

loadTodos()