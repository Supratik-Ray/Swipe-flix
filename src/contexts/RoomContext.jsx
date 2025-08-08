import { createContext, useReducer } from "react";

const RoomContext = createContext();

const initalState = {
  isLoading: false,
  error: "",
  roomCode: null,
  roomId: null,
  user_id: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "START_LOADING":
      return {
        ...state,
        isLoading: true,
      };
    case "ROOM_CREATED":
      return {
        ...state,
        roomCode: action.payload.roomCode,
        roomId: action.payload.roomId,
      };
    case "USER_CREATED":
      return {
        ...state,
        user_id: action.payload,
      };
    case "ERROR_OCCURED":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };
    default:
      return state;
  }
}

function RoomProvider({ children }) {
  const [{ roomCode, roomId, user_id }, dispatch] = useReducer(
    reducer,
    initalState
  );

  return (
    <RoomContext.Provider value={{ roomCode, roomId, user_id, dispatch }}>
      {children}
    </RoomContext.Provider>
  );
}

export { RoomProvider, RoomContext };
