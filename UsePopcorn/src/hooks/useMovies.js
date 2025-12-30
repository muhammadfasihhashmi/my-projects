import { useEffect, useState } from "react";

export function useMovies({ query = "", ApiKey }) {
  const [isError, setIsError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    //using abort controller to abort the previous api fetch
    const controller = new AbortController();
    const signal = controller.signal;

    async function getMovies() {
      setIsError("");
      try {
        setIsLoading(true);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${ApiKey}&s=${query}`,
          { signal }
        );
        if (!res.ok) {
          throw new Error("something went wrong");
        }
        const data = await res.json();
        if (data.Response === "False") {
          throw new Error("something went wrong");
        }
        setMovies(data.Search);
      } catch (error) {
        if (error.name === "AbortError") return;
        setIsError(error.message);
        console.log(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (query.length > 1) {
      getMovies();
    }
    if (query.length < 1) {
      setIsError("Try searching something !!!");
      setMovies([]);
    }
    //cleanup function
    return () => {
      controller.abort();
    };
  }, [query]);

  return { isError, isLoading, movies };
}
