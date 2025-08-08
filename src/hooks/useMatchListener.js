import { useEffect, useState } from "react";
import supabase from "../api/supabaseClient";

function useMatchListener(roomId) {
  const [matchedMovie, setMatchedMovie] = useState(null);
  useEffect(() => {
    const channel = supabase
      .channel("swipe_match_channel")
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "swipes",
          filter: `room_id=eq.${roomId}`,
        },
        async (payload) => {
          const newSwipe = payload.new;
          const { movie_id } = newSwipe;

          const { data, error } = await supabase
            .from("swipes")
            .select("*")
            .eq("room_id", roomId)
            .eq("movie_id", movie_id);

          if (!error && data.length === 2) {
            setMatchedMovie(movie_id);
          }
        }
      )
      .subscribe();

    return () => supabase.removeChannel(channel);
  }, [roomId]);

  return matchedMovie;
}

export { useMatchListener };
