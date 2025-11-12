// Save token + role
export const login = (token, role) => {
  localStorage.setItem("token", token);
  localStorage.setItem("role", role);
};

// Clear session
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};

// Check if logged in
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

// Get user role
export const getRole = () => {
  return localStorage.getItem("role");
};
