'use client';
import { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '@/lib/mockData';

interface CartItem {
    id: string; // unique cart item id (productId__size__color)
    product: Product;
    quantity: number;
    size?: string;
    color?: string;
}

interface CartContextType {
    cart: CartItem[];
    addToCart: (product: Product, quantity?: number, opts?: { size?: string; color?: string }) => void;
    removeFromCart: (cartItemId: string) => void;
    updateQuantity: (cartItemId: string, quantity: number) => void;
    getTotal: () => number;
    clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cart, setCart] = useState<CartItem[]>([]);

    const addToCart = (product: Product, quantity = 1, opts?: { size?: string; color?: string }) => {
        const size = opts?.size;
        const color = opts?.color;
        const cartId = `${product.id}__${size ?? ''}__${color ?? ''}`;

        setCart(prev => {
            const existing = prev.find(item => item.id === cartId);
            if (existing) {
                return prev.map(item => item.id === cartId ? { ...item, quantity: item.quantity + quantity } : item);
            }
            return [...prev, { id: cartId, product, quantity, size, color }];
        });
    };

    const removeFromCart = (cartItemId: string) => {
        setCart(prev => prev.filter(item => item.id !== cartItemId));
    };

    const updateQuantity = (cartItemId: string, quantity: number) => {
        setCart(prev => {
            if (quantity <= 0) return prev.filter(item => item.id !== cartItemId);
            return prev.map(item => item.id === cartItemId ? { ...item, quantity } : item);
        });
    };

    const clearCart = () => setCart([]);

    const getTotal = () => cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, getTotal, clearCart }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error('useCart must be used within CartProvider');
    return context;
};