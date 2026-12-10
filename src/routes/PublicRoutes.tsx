import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoutes = () => {
  const { user, loading } = useAuth();
  if (loading) {
    return <p>Loading....</p>;
  }
  return user ? <Navigate to={"/dashboard"} replace /> : <Outlet />;
};

export default PublicRoutes;
