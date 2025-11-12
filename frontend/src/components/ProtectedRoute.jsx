import { Navigate } from "react-router-dom";
import { isAuthenticated, getRole } from "../utils/auth";

export default function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (role && getRole() !== role) {
    // Redirect to correct dashboard if wrong role
    return <Navigate to={`/${getRole()}`} replace />;
  }

  return children;
}
