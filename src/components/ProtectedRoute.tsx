import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoute: React.FC<{ children: React.ReactElement; redirectTo?: string }> = ({ children, redirectTo = "/login" }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to={redirectTo} replace />;
  return children;
};

export default ProtectedRoute;
