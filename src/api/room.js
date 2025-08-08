import supabase from "./supabaseClient.js";
import randomCodeGenerator from "../utilities/randomCode.js";

//--- FUNCTIONS CREATED ---
//checkIfRoomExists
//getRoomDetails
//createRoom
//joinRoom

export async function checkIfRoomExists(code) {
  try {
    const { data, error } = await supabase
      .from("rooms")
      .select("*")
      .eq("code", code);

    if (error) throw new Error(error.message);

    if (data.length > 0) {
      return { exists: true, error: null, roomId: data[0].id };
    }

    return { exists: false, error: "Room doesn't exist", roomId: null };
  } catch (err) {
    return { exists: false, error: err.message, roomId: null };
  }
}

export async function createRoom() {
  try {
    const randomCode = randomCodeGenerator();
    const { data, error } = await supabase
      .from("rooms")
      .insert({ code: randomCode })
      .select()
      .single();

    if (error) throw new Error(error.message);

    return { roomCode: randomCode, roomId: data.id, error: null };
  } catch (err) {
    return { roomCode: null, roomId: null, error: err.message };
  }
}

export async function createUser(roomId) {
  try {
    const { data, error } = await supabase
      .from("room_users")
      .insert({ room_id: roomId })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return { userId: data.id, error: null };
  } catch (err) {
    return { userId: null, error: err.message };
  }
}

export async function fetchUsers(roomId) {
  try {
    const { data, error } = await supabase
      .from("room_users")
      .select("*")
      .eq("room_id", roomId);

    if (error) throw new Error(error.message);

    return { users: data, error: null };
  } catch (err) {
    return { users: null, error: err.message };
  }
}
