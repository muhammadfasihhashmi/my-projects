import WatchedMovie from "./WatchedMovie";

function WatchedMoviesList({ watched, handleDelete, handleSelectedMovie }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          handleDelete={handleDelete}
          handleSelectedMovie={handleSelectedMovie}
        />
      ))}
    </ul>
  );
}
export default WatchedMoviesList;
