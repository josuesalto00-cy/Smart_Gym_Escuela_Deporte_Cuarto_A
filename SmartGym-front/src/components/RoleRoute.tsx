import { Navigate, Outlet } from "react-router-dom"
import { useAuth } from "../contexts/AuthContext"

interface RoleRouteProps {
  allowedRoles: string[]
}

export default function RoleRoute({ allowedRoles }: RoleRouteProps) {
  const { user, isAuthenticated } = useAuth()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  const hasRole = user.roles.some((role) => allowedRoles.includes(role))

  if (!hasRole) {
    return <Navigate to="/app" replace />
  }

  return <Outlet />
}
