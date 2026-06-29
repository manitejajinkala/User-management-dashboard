import { useState } from "react";

import "./index.css";

const SearchandFilter = () => {
  const [searchQuery, updateSearchQuery] = useState("");

  const changeSearchQuery = (event) => {
    updateSearchQuery(event.target.value);
  };

  const returnToRender = () => (
    <>
      <div className="search-card">
        <input
          className="input-field"
          type="search"
          value={searchQuery}
          placeholder="Enter the firstName or lastname or email..."
          onChange={changeSearchQuery}
        />
      </div>

      <button className="filters-button">Filters</button>
    </>
  );

  return <div className="search-and-filter-card">{returnToRender()}</div>;
};

export default SearchandFilter;
