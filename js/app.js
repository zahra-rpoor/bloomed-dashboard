import "./posts.js"
import "./users.js"
import "./todos.js"

const navLinks = document.querySelectorAll(".nav-link");

const postsSection = document.querySelector("#content");
const usersSection = document.querySelector("#users-section");
const userProfileSection = document.querySelector("#user-profile")
const todosSection = document.querySelector("#todos-section")

// side bar options
navLinks.forEach(function(link){
    link.addEventListener("click", function(event){
        event.preventDefault();

        const selectedSection = link.dataset.section;
      postsSection.classList.add("hidden")
      usersSection.classList.add("hidden")
      userProfileSection.classList.add("hidden")
      todosSection.classList.add("hidden")
      
      if (selectedSection === "posts"){
        postsSection.classList.remove("hidden")
      }

      if (selectedSection === "users"){
        usersSection.classList.remove("hidden")
      }

      if (selectedSection === "todos"){
        todosSection.classList.remove("hidden")
      }



    })
})