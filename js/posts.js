import {getPosts, getUsers, getComments} from "./api.js"

const postContainer = document.querySelector(".posts-container")

const postsSection = document.querySelector("#content");
const postDetailsSection = document.querySelector("#post-details");

const postDetailsContent = document.querySelector("#post-details-content")

const backButton = document.querySelector("#back-to-posts");

const commentsContainer = document.querySelector("#comments-container")
async function loadPosts(){


    try{
        const posts = await getPosts()
        const users = await getUsers()
        console.log(users)
        console.log(posts)


        const postsHTML = posts.map(function(post) {
    const user = users.find(function(user) {
        return user.id === post.userId;
    });

    return `
        <article class="post-card">
            <small>By ${user.name}</small>
            <h3>${post.title}</h3>
            <p>${post.body}</p>
            
            <button class="view-details-btn"  data-id="${post.id}">View Details</button>
        </article>
    `;
    // because post is not available to EventListener due to 
    // Scope, data-id="${post.id}" was added to give each button an id
});
const postsHTMLString = postsHTML.join("");
postContainer.innerHTML = postsHTMLString;
      




// event listener View details
const buttons = document.querySelectorAll(".view-details-btn")

buttons.forEach(function(button){
    button.addEventListener("click", async function(){
    const postId = button.dataset.id;
    const selectedPost = posts.find(function(post){

        return post.id === Number(postId) 
    }   )
 

    // the hidden html
postsSection.classList.add("hidden");
postDetailsSection.classList.remove("hidden")
postDetailsContent.innerHTML = "";
commentsContainer.innerHTML = ""

// adding author name 
const postAuthor = users.find(function(user) {
    return user.id === selectedPost.userId;
});

const comments = await getComments(postId)




postDetailsContent.innerHTML = `
    <h2>${selectedPost.title}</h2>
    <small>By ${postAuthor.name}</small>
    <p>${selectedPost.body}</p>
`;


const commentsHTML = comments.map(function(comment){
    return `
    <article class = "comment-card">
    <h4> ${comment.name}</h4>
    <small> ${comment.email}</small>
    <p> ${comment.body} </p>
    
    </article>`
})
const commentsHTMLString = commentsHTML.join("")
commentsContainer.innerHTML = commentsHTMLString
})
})




// event listenr back
   backButton.addEventListener("click", function() {
    postDetailsSection.classList.add("hidden");
    postsSection.classList.remove("hidden");
    postDetailsContent.innerHTML = "";
    commentsContainer.innerHTML = ""
});


}catch (error){
    console.error("couldn't load posts", error)
}
}
loadPosts()
