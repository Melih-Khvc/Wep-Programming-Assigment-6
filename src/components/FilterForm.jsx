import React from "react";

const FilterForm = ({ filterText, onFilterChange }) => {
    return (
        <div style={{ marginBottom: "20px" }}>
            <input
                type="text"
                placeholder="Filter by title..."
                value={filterText}
                onChange={(e) => onFilterChange(e.target.value)}
                style={{ padding: "8px", width: "100%", maxWidth: "300px" }}
            />
        </div>
    );
};

export default FilterForm;
