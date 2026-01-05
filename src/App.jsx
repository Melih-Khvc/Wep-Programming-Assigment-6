import React, { useEffect, useReducer, useState } from "react";
import { fetchPosts } from "./api/postsApi";
import { postsReducer, INITIAL_STATE } from "./reducer/postsReducer";
import PostList from "./components/PostList";
import FilterForm from "./components/FilterForm";

function App() {
    
    const [state, dispatch] = useReducer(postsReducer, INITIAL_STATE);

  
    const [filterText, setFilterText] = useState("");

    
    useEffect(() => {
        const loadData = async () => {
            dispatch({ type: "FETCH_START" });
            try {
                const data = await fetchPosts();
                dispatch({ type: "FETCH_SUCCESS", payload: data });
            } catch (err) {
                dispatch({ type: "FETCH_ERROR", payload: err.message });
            }
        };

        loadData();
    }, []); 


    const filteredPosts = state.posts.filter((post) =>
        post.title.toLowerCase().includes(filterText.toLowerCase())
    );

    return (
        <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
            <h1>Post Dashboard</h1>

            
            <FilterForm filterText={filterText} onFilterChange={setFilterText} />

            
            {state.loading && <div style={{ color: "blue" }}>Loading posts...</div>}

            {state.error && <div style={{ color: "red" }}>Error: {state.error}</div>}

            {!state.loading && !state.error && filteredPosts.length === 0 && (
                <div style={{ color: "gray" }}>No posts found.</div>
            )}

           
            {!state.loading && !state.error && filteredPosts.length > 0 && (
                <PostList posts={filteredPosts} />
            )}
        </div>
    );
}

export default App;