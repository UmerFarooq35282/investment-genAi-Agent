import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function PrivateRoute() {
  return localStorage.getItem("_id") === null ? <Navigate to="/login" /> : <Outlet />;
}

export default PrivateRoute;
