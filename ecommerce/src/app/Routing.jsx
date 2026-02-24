import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "../components/Navbar";
import HomePage from "../features/products/pages/HomePage";
import SignupPage from "../features/auth/pages/SignupPage";
import LoginPage from "../features/auth/pages/LoginPage";
import CartPage from "../features/cart/pages/CartPage";
import AdminRoute from "../components/AdminRoute";
import AdminDashboard from "../features/dashboard/pages/AdminDashboard";

const routes = createBrowserRouter([
    {
        path: '/',
        element: <Navbar />,
        children: [
            { path: '/', element: <HomePage /> },
            { path: 'signup', element: <SignupPage /> },
            { path: 'login', element: <LoginPage /> },
            { path: 'cart', element: <CartPage /> },
            { path: 'admin', element: <AdminRoute><AdminDashboard /></AdminRoute> },
            {
                path: '*', element: (
                    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
                        <p className="text-6xl">404</p>
                        <p className="text-xl font-semibold text-gray-600">Page Not Found</p>
                    </div>
                )
            },
        ]
    }
])
const Routing = () => <RouterProvider router={routes} />

export default Routing
