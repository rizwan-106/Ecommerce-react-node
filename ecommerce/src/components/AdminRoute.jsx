import React from 'react'
import { useAuth } from '../features/auth/hooks/useAuth'
import { Navigate } from 'react-router'

const AdminRoute = ({ children }) => {
    const { user, role } = useAuth()
    if (!user) return <Navigate to='/login' replace />
    if (role !== "admin") return <Navigate to='/' replace />
    return children
}

export default AdminRoute