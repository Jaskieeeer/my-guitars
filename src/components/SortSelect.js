import React from "react";

function SortSelect({ sortBy, onSortChange }) {
  return (
    <select
      className="form-select mb-4"
      value={sortBy}
      onChange={(e) => onSortChange(e.target.value)}
    >
      <option value="rating_desc">Sort by Rating (High to Low)</option>
      <option value="name_asc">Sort by Name (A to Z)</option>
    </select>
  );
}
export default SortSelect;