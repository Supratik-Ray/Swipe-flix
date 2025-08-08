import { Outlet } from "react-router";
import Navbar from "../../components/Navbar";
import RoomArea from "./RoomArea";
import { MoviesProvider } from "../../contexts/MoviesContext";
import { RoomProvider } from "../../contexts/RoomContext";

function AppLayout() {
  return (
    <div className="min-h-screen">
      <RoomProvider>
        <MoviesProvider>
          <Navbar />
          <main className="flex-grow">
            <Outlet />
          </main>
        </MoviesProvider>
      </RoomProvider>
    </div>
  );
}

export default AppLayout;
