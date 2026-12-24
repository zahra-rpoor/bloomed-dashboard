import {getPosts, getUsers, getComments} from "./api.js"

const postContainer = document.querySelector(".posts-container")

const postsSection = document.querySelector("#content");
const postDetailsSection = document.querySelector("#post-details");

const postDetailsContent = document.querySelector("#post-details-content")

const backButton = document.querySelector("#back-to-posts");

const commentsContainer = document.querySelector("#comments-container")

const searchInput = document.querySelector("#search-input")
const authorFilter = document.querySelector("#author-filter")
const resetFiltersButton = document.querySelector("#reset-filters")

const postsStatus = document.querySelector("#posts-status")

// display post function
function displayPosts(postsToDisplay, users){
    const postsHTML = postsToDisplay.map(function(post){
        const user = users.find(function(user){
            return user.id === post.userId
        })


        return `    <article class="post-card">
                <small>By ${user.name}</small>
                <h3>${post.title}</h3>
                <p>${post.body}</p>
                <button class="view-details-btn" data-id="${post.id}">
                    View Details
                </button>
            </article>
        `;

    })
    postContainer.innerHTML = postsHTML.join("")
}







async function loadPosts(){


    try{
        postsStatus.textContent = "Loading Posts..."
        const posts = await getPosts()
        const users = await getUsers()
        authorFilter.innerHTML = '<option value="all">All Authors</option>';
        users.forEach(function(user){
            const option = document.createElement("option")

            option.value = user.id
            option.textContent = user.name

            authorFilter.appendChild(option)


        })
        


      displayPosts(posts, users)
      postsStatus.textContent = ""


      
// combining Author fiter and Search through applyFilter function
function applyFilters(){
    const searchTerm = searchInput.value.toLowerCase()
    const selectedAuthor = authorFilter.value

    const filteredPosts = posts.filter(function(post){
        const matchesTitle = post.title.toLowerCase().includes(searchTerm)
       
    const matchesAuthor = 
    selectedAuthor === "all" || post.userId === Number(selectedAuthor)


    return matchesTitle && matchesAuthor
    
    
    })
    if (filteredPosts.length === 0) {
    postContainer.innerHTML = "<p>No posts found.</p>";
} else {
    displayPosts(filteredPosts, users);
}
    

}

searchInput.addEventListener("input", applyFilters)
authorFilter.addEventListener("change", applyFilters)
resetFiltersButton.addEventListener("click", function() {
    searchInput.value = "";
    authorFilter.value = "all";

    applyFilters();
});



postContainer.addEventListener("click", async function(event) {
    const button = event.target.closest(".view-details-btn");

    if (!button) return;

    const postId = button.dataset.id;

    const selectedPost = posts.find(function(post) {
        return post.id === Number(postId);
    });

    const postAuthor = users.find(function(user) {
        return user.id === selectedPost.userId;
    });

postsSection.classList.add("hidden");
postDetailsSection.classList.remove("hidden");

postDetailsContent.innerHTML = `
    <h2>${selectedPost.title}</h2>
    <small>By ${postAuthor.name}</small>
    <p>${selectedPost.body}</p>
`;

commentsContainer.innerHTML = "<p>Loading comments...</p>";

try{
    const comments = await getComments(postId);
  

    const commentsHTML = comments.map(function(comment) {
        return `
            <article class="comment-card">
                <h4>${comment.name}</h4>
                <small>${comment.email}</small>
                <p>${comment.body}</p>
            </article>
        `;
    });

    commentsContainer.innerHTML = commentsHTML.join("");

} catch (error) {
    console.error("Couldn't load comments:", error);

    commentsContainer.innerHTML =
        "<p>Failed to load comments. Please try again.</p>";
}


    }) 
    
        backButton.addEventListener("click", function() {
            postDetailsSection.classList.add("hidden");
            postsSection.classList.remove("hidden");
            postDetailsContent.innerHTML = "";
            commentsContainer.innerHTML = "";
        });

}catch (error) {
        console.error("couldn't load posts", error);
        postsStatus.textContent = "Failed to load posts. Please try again."
    }
}

loadPosts();