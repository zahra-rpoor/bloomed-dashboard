import { getUsers , getUserById, getPostsByUserId} from "./api.js"

const userContainer = document.querySelector(".users-container")
// adding HTML elements
const usersSection = document.querySelector("#users-section")
const userProfileSection = document.querySelector("#user-profile")
const userProfileContent = document.querySelector("#user-profile-content")
const userPostsContainer = document.querySelector("#user-posts-container")
const backToUsersButton = document.querySelector("#back-to-users")
const usersStatus = document.querySelector("#users-status")

async function loadUsers(){
try{
    usersStatus.textContent = "Loading users..."
    const users = await getUsers()
  
    const usersHTML = users.map(function(user){
        return`
        <article class = "user-card">
        <h3> ${user.name}</h3>
        <p> @${user.username}</p>
        <p> ${user.email}</p>
        <button class="view-profile-btn" data-id="${user.id}">
    View Profile
</button>
        </article> `
    })
    const userHTMLString = usersHTML.join("");


    userContainer.innerHTML = userHTMLString
    usersStatus.textContent = ""
    const profileButtons = document.querySelectorAll(".view-profile-btn")
    profileButtons.forEach(function(button){
     button.addEventListener("click", async function(){
      const userId = button.dataset.id;
    
    usersSection.classList.add("hidden")
    userProfileSection.classList.remove("hidden")


    userProfileContent.innerHTML = "<p>Loading profile...</p>";
    userPostsContainer.innerHTML = "<p>Loading user posts...</p>";




try {

    const user = await getUserById(userId)
    


    userProfileContent.innerHTML = `
    <h2>${user.name}</h2>
    <p>Username: @${user.username}</p>
    <p>Email: ${user.email}</p>
    <p>City: ${user.address.city}</p>
    <p>Company: ${user.company.name}</p>
    <p>Website: ${user.website}</p>
    `;


    try {
    const userPosts = await getPostsByUserId(userId);

    const postsHTML = userPosts.map(function(post) {
        return `
            <article class="post-card">
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            </article>
        `;
    });

    userPostsContainer.innerHTML = `
        <h3>Posts by ${user.name}</h3>
        ${postsHTML.join("")}
    `;

} catch (error) {
    console.error("Couldn't load user posts:", error);

    userPostsContainer.innerHTML =
        "<p>Failed to load user posts. Please try again.</p>";
}

    
    } catch (error) {
    console.error("Couldn't load user profile:", error);

    userProfileContent.innerHTML =
        "<p>Failed to load user profile. Please try again.</p>";

    userPostsContainer.innerHTML =
        "<p>Failed to load user posts. Please try again.</p>";
}
    })
     })



} catch (error) {
    console.error("Couldn't load users:", error);
    usersStatus.textContent = "Failed to load users. Please try again.";
}

}

backToUsersButton.addEventListener("click", function() {
    userProfileSection.classList.add("hidden");
    usersSection.classList.remove("hidden");

    userProfileContent.innerHTML = "";
    userPostsContainer.innerHTML = "";
});



loadUsers()