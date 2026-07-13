import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ roles }) {
  const { user, isAuthenticated, hasRole } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles?.length && (!user || !roles.some((r) => hasRole(r)))) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

