import React, { useState } from 'react'
import ProductList from '../components/ProductList'
import FilterSidebar from '../components/FilterSidebar'

const HomePage = () => {
    const [showFilter, setShowFilter] = useState(false)
    return (
        <div className='flex min-h-screen bg-gray-50'>

            <div className='lg:hidden fixed bottom-5 right-5 z-50'>
                <button
                    onClick={() => setShowFilter(true)}
                    className='flex items-center gap-2 bg-indigo-600 text-white px-4 py-3 rounded-full shadow-lg text-sm font-semibold'
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 8h10M11 12h2" />
                    </svg>
                    Filters
                </button>
            </div>

            {showFilter && (
                <div
                    className='lg:hidden fixed inset-0 bg-black/40 z-40'
                    onClick={() => setShowFilter(false)}
                />
            )}
            <div className={`
                fixed top-16 left-0 h-full z-50 transition-transform duration-300
                lg:static lg:translate-x-0 lg:h-auto lg:z-auto
                ${showFilter ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <FilterSidebar onClose={() => setShowFilter(false)} />
            </div>
            <div className='flex-1 p-4 md:p-6'>
                <ProductList />
            </div>
        </div>
    )
}

export default HomePage