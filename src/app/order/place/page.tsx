'use client';
import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useRouter } from 'next/navigation';
import { addOrder, Order, loadOrders } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';

export default function PlaceOrder() {
    const { cart, getTotal, clearCart } = useCart();
    const router = useRouter();
    const { user } = useAuth();
    const [address, setAddress] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newOrder: Order = {
            id: Date.now().toString(),
            userId: user?.id ?? 'guest',
            products: cart.map(item => ({ productId: item.product.id, quantity: item.quantity })),
            total: getTotal(),
            status: 'pending',
            address,
            date: new Date(),
        };
    addOrder(newOrder);
    clearCart();
    router.push('/order');
    };

    if (cart.length === 0) return <div>ตะกร้าว่าง</div>;

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-2xl font-bold mb-6">สั่งซื้อ</h1>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <h3>สินค้า:</h3>
                    {cart.map(item => (
                        <p key={item.product.id}>{item.product.name} x{item.quantity} = {item.product.price * item.quantity} บาท</p>
                    ))}
                </div>
                <p className="text-xl font-bold mb-4">รวม: {getTotal()} บาท</p>
                <input
                    type="text"
                    placeholder="ที่อยู่ส่งสินค้า"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-2 border rounded mb-4"
                    required
                />
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">สั่งซื้อ</button>
            </form>
        </div>
    );
}