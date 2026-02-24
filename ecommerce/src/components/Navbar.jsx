import React, { useState } from 'react'
import { NavLink, Outlet } from 'react-router'
import CartIcon from './CartIcon'
import SearchBar from './Input'
import { useCart } from './../features/cart/hooks/useCart';
import Logo from './Logo';
import { useAuth } from '../features/auth/hooks/useAuth';
import { useProduct } from '../features/products/hooks/useProduct';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useEffect } from 'react';

const Navbar = () => {
    const { totalQuantity } = useCart()
    const { isLogin, logout } = useAuth()
    const { searchText, setSearchText } = useProduct()
    const { user, role } = useAuth()
    const [menuOpen, setMenuOpen] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)
    useEffect(() => {
        const closeDropdown = () => setProfileOpen(false);

        window.addEventListener("click", closeDropdown);
        return () => window.removeEventListener("click", closeDropdown);
    }, []);
    return (
        <div className="min-h-screen bg-gray-50">
            <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
                <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
                    <div className="shrink-0">
                        <Logo text={"Marketo"} color={"blue"} role={role} />
                    </div>
                    <div className="hidden sm:flex flex-1 max-w-md">
                        {role !== 'admin' &&
                            <SearchBar
                                type="text"
                                value={searchText}
                                placeholder={"Search products..."}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        }
                    </div>
                    <div className="flex items-center gap-3">
                        {!isLogin ? (
                            <NavLink
                                to="/login"
                                className="hidden sm:inline-flex text-sm font-semibold text-gray-600 hover:text-indigo-600 transition-colors px-3 py-1.5 rounded-lg hover:bg-indigo-50"
                            >
                                Login
                            </NavLink>
                        ) :
                            (<div className="relative">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setProfileOpen(prev => !prev);
                                    }}
                                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition cursor-pointer"
                                >
                                    <span className="text-sm font-medium text-gray-700">
                                        Hello, {user?.user?.name?.split(" ")[0]}
                                    </span>

                                    <ChevronDown
                                        className={`w-4 h-4 transition-transform ${profileOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {profileOpen && (
                                    <div onClick={(e) => e.stopPropagation()} className="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-md z-50 ">
                                        <button
                                            onClick={logout}
                                            className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>)
                        }

                        {role !== "admin" && <NavLink
                            to={"/cart"}
                            className="relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors"
                        >
                            <CartIcon count={totalQuantity} />
                        </NavLink>
                        }
                        <button
                            className="sm:hidden flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors text-gray-600"
                            onClick={() => setMenuOpen(prev => !prev)}
                        >
                            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </button>
                    </div>
                </nav>
                {menuOpen && (
                    <div className="sm:hidden border-t border-gray-100 bg-white px-4 py-4 flex flex-col gap-3">
                        {role !== "admin" &&
                            <SearchBar
                                type="text"
                                value={searchText}
                                placeholder={"Search products..."}
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        }
                        {!isLogin && (
                            <NavLink
                                to={'/login'}
                                onClick={() => setMenuOpen(false)}
                                className="text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors py-2 border-t border-gray-100"
                            >
                                Login
                            </NavLink>
                        )}
                    </div>
                )}
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    )
}

export default Navbar