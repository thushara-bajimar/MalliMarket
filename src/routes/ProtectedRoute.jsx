import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const ProtectedRoute = ({ roles }) => {
  const { currentUser, hasLoggedOut } = useAuth()
  const location = useLocation()

  if (!currentUser) {
    return <Navigate replace state={{ from: location }} to={hasLoggedOut ? '/' : '/login'} />
  }

  if (!roles.includes(currentUser.role)) {
    return <Navigate replace to={`/${currentUser.role}/dashboard`} />
  }

  return <Outlet />
}

export default ProtectedRoute
