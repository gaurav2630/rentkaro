import { Link, useNavigate } from "react-router-dom";
import { logout, getRole } from "../utils/auth";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-blue-600">
        RentKaro
      </Link>
      <div className="flex space-x-4">
        {getRole() === "customer" && (
          <Link to="/customer" className="text-gray-700 hover:text-blue-600">
            Dashboard
          </Link>
        )}
        {getRole() === "owner" && (
          <Link to="/owner" className="text-gray-700 hover:text-green-600">
            Dashboard
          </Link>
        )}
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
