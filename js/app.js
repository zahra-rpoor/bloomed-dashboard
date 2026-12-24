import "./posts.js"
import "./users.js"
import "./todos.js"

const navLinks = document.querySelectorAll(".nav-link");

const postsSection = document.querySelector("#content");
const usersSection = document.querySelector("#users-section");
const userProfileSection = document.querySelector("#user-profile")
const todosSection = document.querySelector("#todos-section")
const postDetailsSection = document.querySelector("#post-details");

// side bar options
navLinks.forEach(function(link){
    link.addEventListener("click", function(event){
        event.preventDefault();
        

        navLinks.forEach(function(navLink) {
    navLink.classList.remove("active");
});

link.classList.add("active");


        const selectedSection = link.dataset.section;
      postsSection.classList.add("hidden")
      usersSection.classList.add("hidden")
      userProfileSection.classList.add("hidden")
      todosSection.classList.add("hidden")
      postDetailsSection.classList.add("hidden")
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