import useRoomUsersListener from "../../hooks/useRoomUsersListener";
import { createRoom, createUser, checkIfRoomExists } from "../../api/room";
import { useRoom } from "../../hooks/useRoom";
import { useState } from "react";
import ReadyToSwipe from "../../components/ReadyToSwipe";

function RoomArea() {
  const [enteredCode, setEnteredCode] = useState("");
  const [isCreating, setIsCreating] = useState("");
  const [isJoining, setIsJoining] = useState("");
  const { roomCode, dispatch } = useRoom();

  const users = useRoomUsersListener();

  async function handleJoinRoom() {
    try {
      setIsJoining(true);
      const { exists, error, roomId } = await checkIfRoomExists(enteredCode);

      if (exists && !error) {
        const { userId, error2 } = await createUser(roomId);
        if (error2) throw new Error(error2);
        dispatch({ type: "USER_CREATED", payload: userId });
        dispatch({
          type: "ROOM_CREATED",
          payload: { roomId, roomCode: enteredCode },
        });
      } else {
        throw new Error("Room not found!");
      }
    } catch (err) {
      console.error(`couldn't join room ${err.message}`);
    } finally {
      setIsJoining(false);
    }
  }

  if (users.length === 2) return <ReadyToSwipe />;

  return (
    <>
      <section className="m-4 lg:m-20 flex flex-col lg:flex-row justify-center gap:5 lg:gap-20">
        <div className="card card-border bg-base-100 lg:w-96 shadow-md">
          <div className="card-body space-y-4">
            <h2 className="card-title text-pink-500 text-xl lg:text-2xl">
              Join Room
            </h2>
            <p className="text-lg">Enter Code and join room of your partner</p>
            <input
              type="text"
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value)}
              placeholder="Enter your code"
              className="input focus:outline-none focus:ring-0"
            />
            <div className="card-actions justify-end">
              <button className="btn btn-secondary" onClick={handleJoinRoom}>
                {isJoining ? "Joining Room" : "Join Room"}
                {isJoining && (
                  <span className="loading loading-dots loading-md"></span>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>
      {roomCode ? (
        <p className="text-center">
          Waiting for your partner{" "}
          <span className="loading loading-dots loading-md"></span>
        </p>
      ) : (
        ""
      )}
    </>
  );
}

export default RoomArea;
