function WatchedMovie({ movie, handleDelete, handleSelectedMovie }) {
  const { imdbID, Poster, Title, imdbRating, userRating, runtime } = movie;
  return (
    <li>
      <img
        src={Poster}
        alt={`${Title} poster`}
        onClick={() => handleSelectedMovie(imdbID)}
      />
      <h3>{Title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{imdbRating.toFixed(1)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{runtime} min</span>
        </p>
      </div>
      <button className="btn-delete" onClick={() => handleDelete(imdbID)}>
        x
      </button>
    </li>
  );
}
export default WatchedMovie;
