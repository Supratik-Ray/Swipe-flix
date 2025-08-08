function CreateRoomCard() {
  async function handleCreateRoom() {
    try {
      setIsCreating(true);
      const { roomId, roomCode, error } = await createRoom();
      if (error) throw new Error(error);

      const { userId, error2 } = await createUser(roomId);
      if (error2) throw new Error(error2);
      dispatch({ type: "USER_CREATED", payload: userId });

      dispatch({ type: "ROOM_CREATED", payload: { roomId, roomCode } });
    } catch (err) {
      console.error(err.message);
    } finally {
      setIsCreating(false);
    }
  }

  return (
    <div className="card card-border bg-base-100 lg:w-96 shadow-md">
      <div className="card-body space-y-4">
        <h2 className="card-title text-green-400 text-xl lg:text-2xl">
          Create Room
        </h2>
        <p className="text-lg">
          Create a room and share the code with your partner
        </p>
        <p>
          Code:{" "}
          <span className="text-green-400 font-bold">
            {roomCode ? roomCode : "?"}
          </span>
        </p>
        <div className="card-actions justify-end">
          <button className="btn btn-success" onClick={handleCreateRoom}>
            {isCreating ? "Creating Room" : "Create Room"}
            {isCreating && (
              <span className="loading loading-dots loading-md"></span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CreateRoomCard;
