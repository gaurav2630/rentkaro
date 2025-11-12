import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import CustomerDashboard from "./pages/CustomerDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import PropertyDetails from "./pages/PropertyDetails";

function Home() {
  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 space-y-4">
      <h1 className="text-4xl font-bold text-gray-800">✨ Welcome to RentKaro ✨</h1>
      <div className="flex space-x-4">
        <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Signup
        </Link>
        <Link to="/login" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
          Login
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/customer"
          element={
            <ProtectedRoute role="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/owner"
          element={
            <ProtectedRoute role="owner">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
        path="/property/:id"
        element={
        <ProtectedRoute role="customer">
          <PropertyDetails />
          </ProtectedRoute>
        }
        />
      </Routes>
    </BrowserRouter>
  );
}
