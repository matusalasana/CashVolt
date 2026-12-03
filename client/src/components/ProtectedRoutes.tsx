import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

const ProtectedRoutes = () => {
  const { data: user, isLoading, isError } = useAuth();

  // Handle error first (more predictable)
  if (isError) {
    return <Navigate to="/" replace />;
  }

  if (isLoading) {
    return (
      <div className="app-loading-state" role="status">
        <div className="app-loading-brand">
          <span className="app-loading-mark" aria-hidden="true">C</span>
          <div>
            <h1>CashVolt</h1>
            <p>Clarity in every transaction</p>
          </div>
        </div>
      </div>
    );
  }

  // Not authenticated
  if (!user) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoutes;