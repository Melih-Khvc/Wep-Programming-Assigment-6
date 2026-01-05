export const fetchPosts = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
        throw new Error("There is an error while loading data.");
    }

    return await response.json();
};