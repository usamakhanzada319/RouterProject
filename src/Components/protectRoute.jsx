import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";

function protectRoute({ children }) {
  const authToken = localStorage.getItem("authToken");

  if (!authToken) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default protectRoute;
