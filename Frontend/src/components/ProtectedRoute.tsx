import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: ("admin" | "teacher" | "parent" | "student")[];
}

export const ProtectedRoute = ({ children, allowedRoles }: ProtectedRouteProps) => {
  const { user, loading, isAuthenticated } = useAuth();

  // While loading auth state, show nothing
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="h-12 w-12 border-4 border-[#10878B] border-t-transparent rounded-full"></div>
          </div>
          <p className="mt-4 text-[#4A7D88] font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  // Not authenticated, redirect to signin
  if (!isAuthenticated || !user) {
    return <Navigate to="/signin" replace />;
  }

  // Check role restrictions if provided
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};
