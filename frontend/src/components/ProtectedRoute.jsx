import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

// Laisse passer seulement les utilisateurs connectés
// (et seulement les admins si adminOnly est vrai)
function ProtectedRoute({ adminOnly = false }) {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/connexion" replace />;
  }
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export default ProtectedRoute;