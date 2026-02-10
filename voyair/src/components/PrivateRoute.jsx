import React from "react";
import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");

  // Check if token exists
  if (!token || token === "undefined" || token === "null") {
    return <Navigate to="/login" />;
  }

  // Token exists → render protected page
  return children;
};

export default PrivateRoute;
