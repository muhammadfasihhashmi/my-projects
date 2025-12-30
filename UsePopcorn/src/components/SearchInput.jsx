import { useEffect, useRef } from "react";

function SearchInput({ setQuery, query }) {
  //use ref to set the searchbar to focus whenever a website run
  const searchInputRef = useRef(null);

  useEffect(() => {
    searchInputRef.current.focus();
  }, []);

  //useeffect to make focus on enter press
  useEffect(() => {
    function searchFocus(e) {
      if (e.key === "Enter") {
        searchInputRef.current.focus();
      }
    }
    document.addEventListener("keydown", searchFocus);
    return () => {
      document.removeEventListener("keydown", searchFocus);
    };
  }, []);

  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      ref={searchInputRef}
    />
  );
}
export default SearchInput;
