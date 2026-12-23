import { getUsers } from "./api.js"

const userContainer = document.querySelector(".users-container")

async function loadUsers(){
    const users = await getUsers()
  
    const usersHTML = users.map(function(user){
        return`
        <article class = "user-card">
        <h3> ${user.name}</h3>
        <p> @${user.username}</p>
        <p> ${user.email}</p>
        <button> View Profile </button>
        </article> `
    })
    const userHTMLString = usersHTML.join("");
    userContainer.innerHTML = userHTMLString
}


loadUsers()