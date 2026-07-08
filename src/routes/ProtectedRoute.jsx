// this page decided who can open a page

import { useState } from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRoles }) {


  const user = JSON.parse(localStorage.getItem("user"));

  // User not logged in
  if (!user) {
    return <Navigate to="/" replace />;
  }

  // User role not allowed
  if (!allowedRoles.includes(user.role_name)) {
    console.log("Access denied")
    return <Navigate to="/unauthorized" replace />;
  }

  // User allowed
  return children;
  
}