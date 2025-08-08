function MovieDetails({ movie }) {
  return (
    <div className="card bg-base-100 h-full w-full shadow-sm p-5 ">
      <figure className="h-1/2 lg:h-2/3">
        <img
          src={movie.Poster}
          alt={movie.Title}
          className="h-full w-full pointer-events-none select-none"
        />
      </figure>
      <div className="card-body h-1/2 lg:h-1/3 ">
        <h2 className="card-title">{movie.Title}</h2>
        <div className="flex justify-between">
          <span className="text-sm italic">{movie.Genre}</span>
          <span>{movie.Year}</span>
        </div>
        <p>
          {movie.Plot.length >= 180
            ? movie.Plot.slice(0, 180) + "..."
            : movie.Plot}
        </p>
      </div>
    </div>
  );
}

export default MovieDetails;
