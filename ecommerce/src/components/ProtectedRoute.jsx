import { Navigate } from 'react-router'
import { useAuth } from '../features/auth/hooks/useAuth'

const ProtectedRoute = ({ children }) => {
    const { isLogin } = useAuth()
    if (!isLogin) return <Navigate to={"/login"} />
    return children
}
export default ProtectedRoute