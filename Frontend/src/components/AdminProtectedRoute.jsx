import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AdminAuthContext";


export default function AdminProtectedRoute({ children }) {
  const { auth, loading } = useAuth();
  const location = useLocation();

  // ⏳ wait until auth check completes
  if (loading) return <p>Loading...</p>;

  // ❌ not logged in
  if (!auth) {
    return (
      <Navigate
        to="/admin/login"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  // ✅ logged in
  return children;
}