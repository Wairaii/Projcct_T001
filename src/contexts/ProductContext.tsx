'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { mockProducts, Product } from '@/lib/mockData';

interface ProductContextType {
    products: Product[];
    filteredProducts: Product[];
    setFilter: (size?: string, maxPrice?: number, color?: string) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
    const [products] = useState(mockProducts);
    const [filteredProducts, setFilteredProducts] = useState(products);

    const setFilter = (size?: string, maxPrice?: number, color?: string) => {
        let filtered = products;
        if (size) filtered = filtered.filter(p => p.size.includes(size.toUpperCase()));
        if (maxPrice) filtered = filtered.filter(p => p.price <= maxPrice);
        if (color) filtered = filtered.filter(p => p.color.includes(color.charAt(0).toUpperCase() + color.slice(1)));
        setFilteredProducts(filtered);
    };

    return (
        <ProductContext.Provider value={{ products, filteredProducts, setFilter }}>
            {children}
        </ProductContext.Provider>
    );
}

export const useProducts = () => {
    const context = useContext(ProductContext);
    if (!context) throw new Error('useProducts must be used within ProductProvider');
    return context;
};