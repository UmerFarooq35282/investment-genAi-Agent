import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function AuthRoutes() {
  return !localStorage.getItem("_id") === null ? (
    <Navigate to="/" />
  ) : (
    <Outlet />
  );
}

export default AuthRoutes;
