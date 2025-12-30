import { useEffect, useState } from "react";

export function useMovieDetail({ ApiKey, movieID }) {
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [movieDetails, setMovieDetails] = useState({});
  useEffect(() => {
    async function getMovieDetail() {
      setIsLoading(true);
      try {
        if (!movieID) {
          throw new Error("key not found");
        }
        //fetching data
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${ApiKey}&i=${movieID}`
        );
        if (!res.ok) {
          throw new Error("network connection fail!");
        }
        const data = await res.json();
        if (!data || data.Response === "False") {
          throw new Error("data not found");
        }
        setMovieDetails(data);
        // console.log(data);
      } catch (error) {
        setError(error.message);
        console.log(error.message);
      } finally {
        setIsLoading(false);
      }
    }
    getMovieDetail();
  }, [movieID]);

  return { error, isLoading, movieDetails };
}
