import { createContext, useReducer } from "react";
import { getOrCreateMovieBatch } from "../api/movie";

const OMDB_API_KEY = "133b7587";
const TRAKT_API_KEY =
  "480b3c49034595ce5639a4a17a3f517a6e5847156401c3cc329e8ced19927b27";

const MoviesContext = createContext();

const initalState = {
  isLoading: false,
  movies: [],
  nextMovies: [],
  error: "",
  batch: 0,
};

function reducer(state, action) {
  switch (action.type) {
    case "movies/loading":
      return { ...state, isLoading: true };
    case "movies/fetched":
      return {
        ...state,
        isLoading: false,
        movies: action.payload,
        batch: state.batch++,
      };
    case "movies/error":
      return { ...state, isLoading: false, error: action.payload };
    case "movies/reload":
      return {
        ...state,
        movies: state.nextMovies,
        nextMovies: [],
        batch: state.batch++,
      };
    case "nextMovies/fetched":
      return { ...state, nextMovies: action.payload };
  }
}

function MoviesProvider({ children }) {
  const [{ movies, isLoading, error, batch }, dispatch] = useReducer(
    reducer,
    initalState
  );

  function getMovieIds(page) {
    return fetch(`https://api.trakt.tv/movies/trending?page=${page}`, {
      headers: {
        "Content-Type": "application/json",
        "trakt-api-version": "2",
        "trakt-api-key": TRAKT_API_KEY,
      },
    });
  }

  async function fetchMovies(roomId, batchIndex) {
    try {
      dispatch({ type: "movies/loading" });
      const { page_1, page_2 } = await getOrCreateMovieBatch(
        roomId,
        batchIndex
      );
      const res = await Promise.all([getMovieIds(page_1), getMovieIds(page_2)]);
      const results = await Promise.all(res.map((r) => r.json()));

      const data = [...results[0], ...results[1]];
      console.log(data);

      const ids = data.map((movie) => movie.movie.ids.imdb).filter(Boolean);

      const responses = await Promise.all(
        ids.map((id) => fetchMovieDetails(id))
      );

      let movies = await Promise.all(
        responses.map((response) => response.json())
      );
      movies = movies.filter((movie) => movie.Response !== "False");

      return movies;
    } catch (error) {
      console.error(error.message);
      dispatch({ type: "movies/error", payload: error.message });
    }
  }

  function fetchMovieDetails(id) {
    return fetch(`https://www.omdbapi.com/?apikey=${OMDB_API_KEY}&i=${id}`);
  }

  return (
    <MoviesContext.Provider
      value={{
        movies,
        fetchMovies,
        fetchMovieDetails,
        isLoading,
        error,
        batch,
        dispatch,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
}

export { MoviesProvider, MoviesContext };
