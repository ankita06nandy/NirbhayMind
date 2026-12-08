import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

const ROLE_HOME = {
  victim: "/victim/dashboard",
  counsellor: "/counsellor/dashboard",
  district_admin: "/district-admin/dashboard",
  state_admin: "/state-admin/dashboard",
};

export function roleHome(role) {
  return ROLE_HOME[role] || "/login";
}

export function ProtectedRoute({ allowedRoles, children }) {
  const { user, profile, loading, profileLoading, profileError } = useAuth();

  if (loading || (user && (profileLoading || (!profile && !profileError)))) {
    return <main className="app"><p>Restoring your secure NirbhayMind session...</p></main>;
  }
  if (!user) return <Navigate to="/login" replace />;
  if (!profile) return <main className="app"><p role="alert">Your account profile could not be loaded: {profileError || "Please contact support."}</p></main>;
  if (allowedRoles && !allowedRoles.includes(profile.role)) {
    return <Navigate to={roleHome(profile.role)} replace />;
  }
  return children || <Outlet />;
}

export function PublicOnlyRoute({ children }) {
  const { user, profile, loading, profileLoading, profileError } = useAuth();
  if (loading || (user && (profileLoading || (!profile && !profileError)))) {
    return <main className="app"><p>Loading...</p></main>;
  }
  if (user && profile) return <Navigate to={roleHome(profile.role)} replace />;
  return children || <Outlet />;
}
