import React, { useState } from 'react'
import Input from '../../../components/Input'
import Button from '../../../components/Button'
import { useProduct } from '../hooks/useProduct'

const sortOptions = [
    { id: 'high-to-low', label: 'Price — High to Low' },
    { id: 'low-to-high', label: 'Price — Low to High' },
]

const FilterSidebar = ({ onClose }) => {
    const [selectedSort, setSelectedSort] = useState(null)

    const { setSort, setOrder, category, setCategory } = useProduct()

    const handleClear = () => {
        setSelectedSort(null)
        // setCategory('')
        setSort('createdAt')
        setOrder('asc')
        // setCategory('')
    }

    const handleApply = () => {
        if (selectedSort === 'high-to-low') {
            setSort('price')
            setOrder('desc')
        } else if (selectedSort === 'low-to-high') {
            setSort('price')
            setOrder('asc')
        }
        if (category.trim()) {
            setCategory(category)
        }
    }

    return (
        <div className="w-72 h-full bg-white shadow-xl border border-gray-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4h18M7 8h10M11 12h2" />
                    </svg>
                    <h2 className="text-sm font-semibold text-gray-800 tracking-wide uppercase">Filters</h2>
                </div>
                <span className="text-xs bg-gray-100 text-gray-500 rounded-full px-2 py-0.5 font-medium">
                    {(selectedSort ? 1 : 0) + (category.trim() ? 1 : 0)} active
                </span>
                <button onClick={onClose} className='md:hidden text-gray-400 hover:text-gray-700'>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>

            <div className="px-6 py-4 space-y-6">
                <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Sort By</p>
                    <ul className="space-y-1">
                        {sortOptions.map((opt) => (
                            <li key={opt.id}>
                                <button
                                    onClick={() => setSelectedSort(opt.id)}
                                    className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 flex items-center justify-between group
                                        ${selectedSort === opt.id
                                            ? 'bg-indigo-600 text-white shadow-sm'
                                            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    {opt.label}
                                    {selectedSort === opt.id && (
                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                        </svg>
                                    )}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="border-t border-dashed border-gray-200" />
                <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Category</p>
                    <div className="relative">
                        <Input
                            type="text"
                            placeholder="e.g. cloth, electronics"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full text-sm rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent transition"
                        />
                        {category && (
                            <button
                                onClick={() => setCategory('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 transition"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>
                    <p className="text-xs text-gray-400 mt-1.5 pl-1">Separate multiple with commas</p>
                </div>
            </div>

            <div className="px-6 py-2 bg-gray-50 border-t border-gray-100 flex gap-2.5 justify-end">
                <Button
                    buttonText="Clear All"
                    size="md"
                    variant="tertiary"
                    onClick={handleClear}
                />
                <Button
                    buttonText="Apply"
                    size="md"
                    onClick={handleApply}
                />
            </div>
        </div>
    )
}
export default FilterSidebar