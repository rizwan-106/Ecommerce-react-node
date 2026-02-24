import React from 'react'
import { FiShoppingCart } from 'react-icons/fi'

const CartIcon = ({ count, onClick }) => {
    return (
        <div className="relative cursor-pointer" onClick={onClick}>
            <FiShoppingCart size={24} />
            {count > 0 && (
                <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs px-2 rounded-full">
                    {count}
                </span>
            )}
        </div>

    )
}

export default CartIcon