import "./posts.js"
import "./users.js"
const navLinks = document.querySelectorAll(".nav-link");

const postsSection = document.querySelector("#content");
const usersSection = document.querySelector("#users-section");
const userProfileSection = document.querySelector("#user-profile")


// side bar options
navLinks.forEach(function(link){
    link.addEventListener("click", function(event){
        event.preventDefault();

        const selectedSection = link.dataset.section;
      postsSection.classList.add("hidden")
      usersSection.classList.add("hidden")
      userProfileSection.classList.add("hidden")
      
      if (selectedSection === "posts"){
        postsSection.classList.remove("hidden")
      }

      if (selectedSection === "users"){
        usersSection.classList.remove("hidden")
      }



    })
})