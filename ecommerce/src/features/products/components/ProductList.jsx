import React from 'react'
import { useProduct } from './../hooks/useProduct';
import ProductCard from './ProductCard';
import Spinner from '../../../components/Spinner';
import { useCart } from '../../cart/hooks/useCart';

const ProductList = () => {
    const { loading, filteredProducts } = useProduct()
    const { addToCart, cartItems } = useCart()
    if (loading) {
        return (
            <div className="min-h-[70vh] flex items-center justify-center">
                <Spinner />
            </div>
        )
    }
    if (filteredProducts.length === 0) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 text-center px-4">
                <div className="text-5xl">🔍</div>
                <h2 className="text-xl font-semibold text-gray-700">No products found</h2>
                <p className="text-sm text-gray-400">Try searching for something else</p>
            </div>
        )
    }
    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id || product._id} product={product} addToCart={addToCart} cartItems={cartItems} />
                ))}
            </div>
        </div>
    )
}

export default ProductList