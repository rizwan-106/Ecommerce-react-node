import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext()
export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(() => {
        try {
            const raw = localStorage.getItem("cart");
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            console.warn('Failed to parse cart from localStorage, resetting to empty', e);
            return [];
        }
    });

    const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0)

    useEffect(() => {
        try {
            localStorage.setItem("cart", JSON.stringify(cartItems))
        } catch (e) {
            console.warn('Failed to save cart to localStorage', e)
        }
    }, [cartItems])

    const addToCart = useCallback((productId) => {
        setCartItems(prev => {
            const existing = prev.find(item => item.id === productId)
            if (existing) {
                return prev.map(item =>
                    item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
                )
            }
            return [...prev, { id: productId, quantity: 1 }]
        })
        toast.success("Product added in Cart...")
    }, [])

    const removeFromCart = useCallback((productId) => {
        setCartItems(prev => prev.filter(item => item.id !== productId))
    }, [])

    const increaseByQty = useCallback((productId) => {
        setCartItems(prev => prev.map(item => item.id === productId ? { ...item, quantity: item.quantity + 1 } : item))
    }, [])

    const decreaseByQty = useCallback((productId) => {
        setCartItems(prev =>
            prev
                .map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
                .filter(item => item.quantity > 0)
        )
    }, [])

    const clearCart = useCallback(() => {
        setCartItems([])
    }, [])

    const value = useMemo(() => ({
        cartItems,
        addToCart,
        removeFromCart,
        increaseByQty,
        decreaseByQty,
        clearCart,
        totalQuantity
    }), [cartItems, addToCart, removeFromCart, increaseByQty, decreaseByQty, clearCart, totalQuantity])
    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export default CartContext;