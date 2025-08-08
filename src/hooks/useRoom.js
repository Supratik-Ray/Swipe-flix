import { useContext } from "react";
import { RoomContext } from "../contexts/RoomContext";

function useRoom() {
  const context = useContext(RoomContext);
  if (context === undefined)
    throw new Error("RoomContext is being used outside RoomProvider");
  return context;
}

export { useRoom };
