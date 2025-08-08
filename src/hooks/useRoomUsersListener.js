import { useContext, useEffect, useState } from "react";
import supabase from "../api/supabaseClient";
import { RoomContext } from "../contexts/RoomContext";
import { fetchUsers } from "../api/room";

export default function useRoomUsersListener() {
  const { roomId } = useContext(RoomContext);

  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!roomId) return;

    async function loadUsers() {
      const { users } = await fetchUsers(roomId);
      setUsers(users);
    }

    loadUsers();

    const subscription = supabase
      .channel("room_user_changes")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "room_users",
          filter: `room_id=eq.${roomId}`,
        },
        () => {
          loadUsers();
        }
      )
      .subscribe();

    return () => supabase.removeChannel(subscription);
  }, [roomId]);

  return users;
}
