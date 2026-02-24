import { createContext, useEffect, useMemo, useState } from "react";
import { fetchAllProduct, createProduct, deleteProd, updateProduct } from "../services/productServices";

const ProductContext = createContext()
export const ProductProvider = ({ children }) => {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [searchText, setSearchText] = useState("")
    const [debounce, setDebounce] = useState("")
    const [error, setError] = useState("");
    const [sort, setSort] = useState('createdAt')
    const [order, setOrder] = useState('asc')
    const [category, setCategory] = useState('')

    useEffect(() => {
        const getProducts = async () => {
            setLoading(true)
            try {
                const data = await fetchAllProduct(sort, order, category)
                setProducts(data)
            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false)
            }
        }
        getProducts()
    }, [sort, order, category])

    const createNewProduct = async (formData) => {
        try {
            setLoading(true)
            setError("");
            const data = await createProduct(formData)
            setProducts(prev => [...prev, data.product]);
        } catch (err) {
            setError(err.message || "Failed to create product");
            console.error(err);
            throw err;
        } finally {
            setLoading(false);
        }
    }
     const updateExistingProduct = async (id, formData) => {
        setLoading(true);
        setError("");
        try {
            const data = await updateProduct(id, formData);
            setProducts(prev => prev.map(p => p._id === id ? data.product : p));
            return data;
        } catch (err) {
            setError(err?.message || "Failed to update product");
            console.error(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const deleteProduct = async (productId) => {
        setLoading(true);
        setError("");
        try {
            await deleteProd(productId);
            setProducts(prev => prev.filter(p => p._id !== productId));
        } catch (err) {
            setError(err?.message || "Failed to delete product");
            console.error(err);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Debouncing
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebounce(searchText)
        }, 500)
        return () => clearTimeout(timer)
    }, [searchText])

    const filteredProducts = useMemo(() => {
        return products.filter(product => typeof product.title === "string" && product?.title?.toLowerCase?.().includes(debounce.toLowerCase())
        )
    }, [products, debounce])

    const value = useMemo(() => ({
        loading, error, products, searchText, setSearchText, filteredProducts, createNewProduct, updateExistingProduct, deleteProduct
        , sort, setSort, order, setOrder, category, setCategory
    }), [loading, error, products, searchText, filteredProducts, sort, order, category, setCategory
    ])
    return (
        <ProductContext.Provider value={value}>
            {children}
        </ProductContext.Provider>
    )
}

export default ProductContext