import { createContext, useMemo, useState } from "react";


const AuthContext = createContext()
export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user")) || null
    );
    const isLogin = !!user
    const token = user?.token
    const role = user?.user?.role || null

    const login = (userData) => {
        setUser(userData)
        localStorage.setItem("user", JSON.stringify(userData));
    }
    const logout = () => {
        setUser(null)
        localStorage.removeItem("user");
        localStorage.removeItem("cart");  

    }

    const value = useMemo(() => ({ token, user, login, logout, isLogin, role }), [isLogin, token, role, user])
    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
export default AuthContext