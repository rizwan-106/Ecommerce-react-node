import React from 'react'
import { AiOutlineDelete } from "react-icons/ai";
import Button from '../../../components/Button';

const CartItem = ({ item, removeFromCart, increaseByQty, decreaseByQty }) => {
    const price = typeof item.price === 'number' ? item.price.toFixed(2) : item.price
    return (
        <div className="bg-white rounded-2xl shadow-sm p-4 flex gap-4 items-center">
            <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden bg-gray-50 border border-gray-100">
                <img
                    src={item.images?.[0]?.url} alt={item.title}
                    className="w-full h-full object-contain p-2"
                />
            </div>
            <div className="flex-1 min-w-0">
                <h1 className="text-lg font-semibold text-gray-800 truncate">{item.title}</h1>
                <p className="text-md text-gray-400 truncate mt-0.5">{item.description}</p>

                <div className="flex items-center justify-between mt-3">
                    <span className="text-base font-bold text-indigo-600">${price}</span>

                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => decreaseByQty(item.id)}
                            aria-label={item.quantity === 1 ? `Remove ${item.title}` : `Decrease quantity of ${item.title}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 hover:text-red-500 transition-colors text-gray-500"
                        >
                            {item.quantity === 1
                                ? <AiOutlineDelete className="w-4 h-4" />
                                : <span className="text-lg leading-none">−</span>
                            }
                        </button>

                        <span className="w-6 text-center text-sm font-semibold text-gray-800">
                            {item.quantity}
                        </span>

                        <button
                            onClick={() => increaseByQty(item.id)}
                            aria-label={`Increase quantity of ${item.title}`}
                            className="w-8 h-8 flex items-center justify-center rounded-lg border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600 transition-colors text-gray-500"
                        >
                            <span className="text-lg leading-none">+</span>
                        </button>
                    </div>
                    <Button buttonText={"Remove"} variant='ghost' onClick={() => removeFromCart(item.id)} aria-label={`Remove ${item.title}`} />
                </div>
            </div>
        </div>
    )
}

export default React.memo(CartItem)