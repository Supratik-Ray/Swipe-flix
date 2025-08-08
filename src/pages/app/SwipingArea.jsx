import TinderCard from "react-tinder-card";
import Confetti from "react-confetti";
import { useMovies } from "../../hooks/useMovies";
import { useRoom } from "../../hooks/useRoom";
import { uploadSwipe } from "../../api/swipe";
import { useMatchListener } from "../../hooks/useMatchListener";
import MovieDetails from "../../components/MovieDetails";
import { useEffect, useState } from "react";

function SwipingArea() {
  const { movies, batch, fetchMovieDetails, fetchMovies, dispatch } =
    useMovies();
  const { roomId, player_id } = useRoom();
  const [matchedMovieDetails, setMatchedMovieDetails] = useState(null);

  const matchedMovie = useMatchListener(roomId);

  useEffect(() => {
    if (matchedMovie) {
      async function getMovieDetails() {
        const res = await fetchMovieDetails(matchedMovie);
        const data = await res.json();
        setMatchedMovieDetails(data);
      }

      getMovieDetails();
    }
  }, [matchedMovie, fetchMovieDetails, setMatchedMovieDetails]);

  async function prepareNextBatch() {
    const movies = await fetchMovies(roomId, batch + 1);
    dispatch({ type: "nextMovies/fetched", payload: movies });
  }

  function handleSwipe(direction, movieId, movieIndex) {
    if (direction === "right") {
      uploadSwipe(roomId, player_id, movieId, batch);
    }

    if (movieIndex === Math.floor(movies.length / 2)) {
      prepareNextBatch();
    }
    if (movieIndex === 0) {
      console.log("wow");
      dispatch({ type: "movies/reload" });
    }
  }

  if (matchedMovie && matchedMovieDetails)
    return (
      <div className="flex justify-center items-center flex-col gap-6 mx-4 lg:mx-auto lg:h-[80vh] lg:w-96 mt-10">
        <Confetti />
        <p className="text-lg lg:text-2xl">You both matched 🎉🥳!</p>
        <MovieDetails movie={matchedMovieDetails} />
      </div>
    );

  return (
    <div className="flex justify-center px-4 sm:px-0">
      <div className="relative h-[80vh] w-full max-w-sm mt-10">
        {movies.map((movie, index) => (
          <TinderCard
            key={movie.imdbID || index}
            className="absolute h-full w-full"
            preventSwipe={["up", "down"]}
            onSwipe={(dir) => handleSwipe(dir, movie.imdbID, index)}
          >
            <MovieDetails movie={movie} />
          </TinderCard>
        ))}
      </div>
    </div>
  );
}

export default SwipingArea;
