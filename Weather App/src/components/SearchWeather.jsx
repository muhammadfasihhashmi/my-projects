import { useState } from "react";

function SearchWeather({ setLocation, error, setError }) {
  const [searchInput, setSearchInput] = useState("");

  const handleFormSubmit = (event) => {
    event.preventDefault();
    if (error) {
      setError("");
    }
    setLocation(searchInput.trim());
    setSearchInput("");
  };

  return (
    <form className="search-bar flex-box" onSubmit={handleFormSubmit}>
      <input
        type="text"
        placeholder="Search city"
        value={searchInput}
        onChange={(event) => setSearchInput(event.target.value)}
      />
      <button type="submit">
        <i className="fa-solid fa-magnifying-glass"></i>
      </button>
    </form>
  );
}
export default SearchWeather;
