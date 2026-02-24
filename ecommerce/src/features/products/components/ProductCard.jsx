import React, { useState } from 'react'
const ProductCard = ({ product, addToCart }) => {

    const [readMore, setReadMore] = useState(false)
    const updatedDescription = readMore
        ? product.description
        : product.description.substring(0, 60) + "..."
    const price = typeof product.price === 'number' ? product.price.toFixed(2) : product.price

    return (
        <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden border border-gray-100 hover:-translate-y-1">
            <div className="h-48 bg-gray-50 flex items-center justify-center p-4 border-b border-gray-100">
                <img
                    src={product.images?.[0]?.url} alt={product.title}
                    className="h-full w-full object-contain"
                />
            </div>
            <div className="flex flex-col flex-1 p-4 gap-3">

                <h2 className="text-lg font-semibold text-gray-800 line-clamp-2 leading-snug">
                    {product.title}
                </h2>
                <div className="text-md text-gray-400 leading-relaxed">
                    <span>{updatedDescription}</span>
                    <button
                        onClick={() => setReadMore(!readMore)}
                        className="ml-1 text-indigo-500 hover:text-indigo-700 font-medium transition-colors"
                    >
                        {readMore ? 'view less' : 'read more'}
                    </button>
                </div>
                {/* <p>{product.category}</p> */}
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100 gap-2 flex-wrap">
                    <span className="text-base font-bold text-indigo-600">
                        ${price}
                    </span>

                    <button
                        onClick={() => addToCart(product._id)}
                        className={`text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 bg-indigo-600 text-white hover:bg-indigo-700 active:scale-95 cursor-pointer whitespace-nowrap`}
                    >Add to Cart</button>
                </div>
            </div>
        </div>
    )
}

export default ProductCard