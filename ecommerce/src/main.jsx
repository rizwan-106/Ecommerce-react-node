import { createRoot } from 'react-dom/client'
import './index.css'
import App from './app/App.jsx'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './features/auth/provider/AuthProvider.jsx'
import { ProductProvider } from './features/products/provider/ProductContext.jsx'
import { CartProvider } from './features/cart/provider/CartProvider.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <ProductProvider>
      <CartProvider>
        <App />
        <Toaster position="top-right"
          reverseOrder={false} />
      </CartProvider>
    </ProductProvider>
  </AuthProvider>
)
