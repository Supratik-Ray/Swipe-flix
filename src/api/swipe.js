import supabase from "./supabaseClient";

export async function uploadSwipe(roomId, userId, movieId, batchIndex) {
  try {
    const { error } = await supabase.from("swipes").insert({
      room_id: roomId,
      room_user_id: userId,
      movie_id: String(movieId),
      batch_index: batchIndex,
    });

    if (error) throw new Error(error);
  } catch (err) {
    console.error(err.message);
  }
}
