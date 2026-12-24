



// defined the url as   base_url
const BASE_URL = "https://jsonplaceholder.typicode.com";



 export async function getPosts(){
try{
    const response = await fetch(`${BASE_URL}/posts`)
    if (!response.ok){
        throw new Error("Failed to fetch the posts")
    }
    const posts = await response.json();
    return posts

} catch(error){
    console.error("Error fetching posts: ", error)
    throw error
}
}


// function for finding users id
export async function getUsers(){
    const response = await fetch(  `${BASE_URL}/users`)
    const users = await response.json();
    console.log("profile user:", users)
    return users
}


export async function getComments(postId) {
    const response = await fetch(`${BASE_URL}/posts/${postId}/comments`);
    const comments = await response.json();
    return comments;
}



// get user by ID
export async function getUserById(userId){
    const response = await fetch(`${BASE_URL}/users/${userId}`);
    const user = await response.json()

    return user
}


// recieving specific user's info

export async function getPostsByUserId(userId){
const response = await fetch(`${BASE_URL}/posts?userId=${userId}`)
const posts = await response.json()

return posts

}


// Get all todos
export async function getTodos() {
    const response = await fetch(`${BASE_URL}/todos`)
    const todos = await response.json()
    return todos
    
}