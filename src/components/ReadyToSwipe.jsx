import { useNavigate } from "react-router";
import { useMovies } from "../hooks/useMovies";
import { useRoom } from "../hooks/useRoom";

function ReadyToSwipe() {
  const {
    isLoading: isLoadingMovies,
    fetchMovies,
    dispatch,
    batch,
  } = useMovies();
  const { roomId } = useRoom();

  const navigate = useNavigate();

  async function handleStartSwiping() {
    const movies = await fetchMovies(roomId, batch);
    dispatch({ type: "movies/fetched", payload: movies });
    navigate("swiping");
  }

  return (
    <section className="m-20 mx-10 flex justify-center items-center flex-col max-w-md lg:mx-auto gap-10 text-center">
      <p className="text-lg lg:text-xl">
        Swipe right if u wanna watch the movie 👉✅
      </p>
      <p>OR</p>
      <p className="text-lg lg:text-xl">
        Swipe left if u don't wanna watch the movie 👈❌
      </p>
      <button onClick={handleStartSwiping} className="btn btn-primary">
        {isLoadingMovies ? "Please wait" : "Start Swiping"}
        {isLoadingMovies && (
          <span className="loading loading-dots loading-md"></span>
        )}
      </button>
    </section>
  );
}

export default ReadyToSwipe;
