import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import Homepage from "./pages/Homepage";
import AppLayout from "./pages/app/AppLayout";
import RoomArea from "./pages/app/RoomArea";
import SwipingArea from "./pages/app/SwipingArea";
import PageNotFound from "./components/PageNotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<RoomArea />} />
          <Route path="room" element={<Navigate to="/app" replace />} />
          <Route path="swiping" element={<SwipingArea />} />
          <Route path="*" element={<PageNotFound />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
