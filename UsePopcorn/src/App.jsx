import { useEffect, useState } from "react";
import { useMovies } from "./hooks/useMovies";
import { getLocalStorage } from "./helpers/helper";
import Navbar from "./components/Navbar";
import Logo from "./components/Logo";
import SearchInput from "./components/SearchInput";
import SearchResult from "./components/SearchResult";
import Main from "./components/Main";
import Box from "./components/Box";
import MoviesList from "./components/MoviesList";
import Summary from "./components/Summary";
import WatchedMoviesList from "./components/WatchedMoviesList";
import LoadingSpinner from "./components/LoadingSpinner";
import MovieDetails from "./components/MovieDetail";
import ErrorMessage from "./components/ErrorMessage";

export const ApiKey = "b4ec1a51";

function App() {
  const [query, setQuery] = useState("");
  //custom hook
  const { isError, isLoading, movies } = useMovies({ query, ApiKey });
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [watched, setWatched] = useState(() =>
    getLocalStorage("watchedMovies", [])
  );

  function handleSelectedMovie(id) {
    setSelectedMovie((prevId) => (id === prevId ? null : id));
  }
  function handleSetWatched(movie) {
    setWatched((watched) => [...watched, movie]);
  }
  function handleDelete(imdbID) {
    const newArr = watched.slice().filter((movie) => movie.imdbID !== imdbID);
    setWatched(newArr);
  }

  useEffect(() => {
    localStorage.setItem("watchedMovies", JSON.stringify(watched));
  }, [watched]);

  useEffect(() => {
    function closeDetails(e) {
      if (e.key === "Escape") {
        handleSelectedMovie(null);
      }
    }
    document.addEventListener("keydown", closeDetails);
    return () => {
      document.removeEventListener("keydown", closeDetails);
    };
  }, []);

  return (
    <>
      <Navbar>
        <Logo />
        <SearchInput setQuery={setQuery} query={query} />
        <SearchResult movies={movies} />
      </Navbar>
      <Main>
        <Box>
          {isError && <ErrorMessage error={isError} />}
          {isLoading && <LoadingSpinner />}
          {!isError && !isLoading && (
            <MoviesList
              movies={movies}
              handleSelectedMovie={handleSelectedMovie}
            />
          )}
        </Box>
        <Box>
          <Summary watched={watched} />
          <WatchedMoviesList
            watched={watched}
            handleDelete={handleDelete}
            handleSelectedMovie={handleSelectedMovie}
          />
        </Box>
      </Main>
      {selectedMovie && (
        <div className="modal-overlay">
          <MovieDetails
            selectedMovie={selectedMovie}
            handleSetWatched={handleSetWatched}
            watched={watched}
            handleSelectedMovie={handleSelectedMovie}
          />
        </div>
      )}
    </>
  );
}
export default App;
