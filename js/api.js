



// defined the url as   base_url
const BASE_URL = "https://jsonplaceholder.typicode.com";

async function fetchData(endpoint) {
    try {
        const response = await fetch(`${BASE_URL}${endpoint}`);

        if (!response.ok) {
            throw new Error(`Failed to fetch data: ${response.status}`);
        }

        const data = await response.json();
        return data;

    } catch (error) {
        console.error("API Error:", error);
        throw error;
    }
}




export async function getPosts() {
    return await fetchData("/posts");
}



// function for finding users id
export async function getUsers() {
    return fetchData("/users");
}


export async function getComments(postId) {
    return fetchData(`/posts/${postId}/comments`);
}



// get user by ID
export async function getUserById(userId) {
    return fetchData(`/users/${userId}`);
}



// recieving specific user's info

export async function getPostsByUserId(userId) {
    return fetchData(`/posts?userId=${userId}`);
}


// Get all todos
export async function getTodos() {
    return fetchData("/todos");
}
