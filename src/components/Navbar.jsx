import { Link } from "react-router";
import ThemeToggler from "./ThemeToggler";
function Navbar() {
  return (
    <div className="navbar bg-base-100 shadow-sm px-10 flex justify-between">
      <Link to="/" className="text-xl font-bold">
        SwipeFlix
      </Link>
      <ThemeToggler />
    </div>
  );
}

export default Navbar;
