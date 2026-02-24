import React, { useMemo } from 'react'
import { useCart } from '../hooks/useCart'
import { NavLink } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { useProduct } from '../../products/hooks/useProduct';
import { ShoppingCart, ShoppingBag, ArrowRight } from 'lucide-react';

const CartPage = () => {
    const { cartItems, totalQuantity, removeFromCart, increaseByQty, decreaseByQty } = useCart()
    const { products } = useProduct()
    const cartData = useMemo(() => {
        return cartItems.map(item => {
            const product = products.find(p => p._id === item.id)
            if (!product) return null;
            return { ...product, id: product._id, quantity: item.quantity }
        }).filter(Boolean)
    }, [cartItems, products])

    const totalAmount = useMemo(() => {
        const total = cartData.reduce((sum, item) => sum + item.price * item.quantity, 0);
        return Math.round(total * 100) / 100;
    }, [cartData]);

    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-6 px-4">
                <div className="bg-white rounded-2xl shadow-sm p-12 flex flex-col items-center gap-4 max-w-sm w-full">
                    <div className="bg-indigo-50 p-5 rounded-full">
                        <ShoppingCart className="w-12 h-12 text-indigo-400" />
                    </div>
                    <h1 className="text-2xl font-bold text-gray-800">Your cart is empty</h1>
                    <p className="text-gray-500 text-center text-sm">
                        Looks like you haven't added anything yet.
                    </p>
                    <NavLink
                        to={"/"}
                        className="mt-2 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 transition-colors text-white font-semibold py-3 px-6 rounded-xl"
                    >
                        <ShoppingBag className="w-4 h-4" />
                        Shop Now
                    </NavLink>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 py-10 px-4">
            <div className="max-w-6xl mx-auto w-full overflow-hidden">
                <h1 className="text-3xl font-bold text-gray-800 mb-8">
                    Shopping Cart
                    <span className="ml-3 text-sm font-medium bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
                        {totalQuantity} items
                    </span>
                </h1>

                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="flex-1 min-w-0 flex flex-col gap-4 w-full">
                        {cartData.map(item => (
                            <CartItem key={item.id || item._id} item={item} removeFromCart={removeFromCart} increaseByQty={increaseByQty} decreaseByQty={decreaseByQty} />
                        ))}
                    </div>
                    <div className="w-full lg:w-72 shrink-0">
                        <div className="bg-white rounded-2xl shadow-sm p-6 lg:sticky lg:top-6">
                            <h2 className="text-lg font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100">
                                Order Summary
                            </h2>

                            <div className="flex flex-col gap-3 text-sm text-gray-600">
                                <div className="flex justify-between">
                                    <span>Subtotal ({totalQuantity} items)</span>
                                    <span className="font-medium text-gray-800">${totalAmount}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Shipping</span>
                                    <span className="text-green-600 font-medium">Free</span>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-gray-800 text-base">
                                <span>Total</span>
                                <span className="text-indigo-600 text-lg">${totalAmount}</span>
                            </div>

                            <button className="mt-6 w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition-all text-white font-semibold py-3.5 px-6 rounded-xl">
                                Checkout
                                <ArrowRight className="w-4 h-4" />
                            </button>

                            <NavLink
                                to={"/"}
                                className="mt-3 w-full flex items-center justify-center text-sm text-indigo-600 hover:text-indigo-800 transition-colors font-medium"
                            >
                                ← Continue Shopping
                            </NavLink>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default CartPage