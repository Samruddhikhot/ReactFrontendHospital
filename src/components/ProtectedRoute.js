// import { useSelector } from "react-redux"
// import { Navigate, useLocation } from "react-router-dom"

// function ProtectedRoute({ children, allowedRoles }) {
//   const { isAuthenticated, role } = useSelector((s) => s.auth)
//   const location = useLocation()

//   if (!isAuthenticated) {
//     return <Navigate to="/login" state={{ from: location }} replace />
//   }
//   if (!allowedRoles.includes(role)) {
//     // Redirect to role's default dashboard if different
//     if (role === "Patient") return <Navigate to="/patient/dashboard" replace />
//     if (role === "Doctor") return <Navigate to="/doctor/dashboard" replace />
//     if (role === "Admin") return <Navigate to="/admin/dashboard" replace />
//     return <Navigate to="/" replace />
//   }
//   return children
// }

// export default ProtectedRoute


import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, allowedRoles }) => {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) return <Navigate to="/login" />; // Not logged in
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/login" />; // Role not allowed

  return children;
};

export default PrivateRoute;
