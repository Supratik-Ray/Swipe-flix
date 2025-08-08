import { getTwoDistinctRandomPages } from "../utilities/randomPage";
import supabase from "./supabaseClient";

export async function getOrCreateMovieBatch(roomId, batchIndex) {
  // 1. Try to fetch existing batch
  const { data: existingBatch } = await supabase
    .from("movie_batches")
    .select("*")
    .eq("room_id", roomId)
    .eq("batch_index", batchIndex)
    .single(); // only one per room per batch index

  if (existingBatch) return existingBatch;

  // 2. Generate page numbers
  const [page1, page2] = getTwoDistinctRandomPages();

  // 3. Try to insert new batch
  const { data: insertedBatch, error } = await supabase
    .from("movie_batches")
    .insert([
      {
        room_id: roomId,
        batch_index: batchIndex,
        page_1: page1,
        page_2: page2,
      },
    ])
    .select()
    .single();

  if (!error) return insertedBatch;

  // 4. Race condition — fallback to fetching again
  const { data: fallbackBatch } = await supabase
    .from("movie_batches")
    .select("*")
    .eq("room_id", roomId)
    .eq("batch_index", batchIndex)
    .single();

  return fallbackBatch;
}
