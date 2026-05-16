import React from "react";

function SearchBar({ val, setVal }) {
  return (
    <input className="search-input"
      type="text"
      placeholder="Rechercher une note"
      value={val}
      onChange={(e) => setVal(e.target.value)}
    />
  );
}

export default SearchBar;