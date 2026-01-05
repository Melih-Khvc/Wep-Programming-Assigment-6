import React from "react";

const Post = ({ title, body }) => {
    return (
        <div style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px", borderRadius: "5px" }}>
            <h3 style={{ textTransform: "capitalize" }}>{title}</h3>
            <p>{body}</p>
        </div>
    );
};

export default Post;
