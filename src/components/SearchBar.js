import React, { useState } from 'react';

function SearchBar({ onSearch , searchQuery, setSearchQuery }) {

    return (
        <input 
        type="text" 
        placeholder="Search guitars..." 
        className="form-control mb-4"
        value={searchQuery}
        onChange={(e) => onSearch(e.target.value)}
        />
    );
}
export default SearchBar;