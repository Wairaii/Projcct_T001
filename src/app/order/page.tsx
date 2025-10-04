"use client";
import { useState, useEffect } from 'react';
import { useCart } from '@/contexts/CartContext';
import Button from '@/components/UI/Button';
import Card from '@/components/UI/Card';
import { addOrder, loadOrders, Order } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';

export default function OrderPage() {
    const { cart, getTotal, clearCart, updateQuantity, removeFromCart } = useCart();
    const { user } = useAuth();
    const [address, setAddress] = useState('');
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        if (user) setOrders(loadOrders().filter(o => o.userId === user.id));
    }, [user]);

    const handlePlaceOrder = () => {
        if (!address) return alert('กรุณากรอกที่อยู่สำหรับจัดส่ง');
        if (cart.length === 0) return alert('ตะกร้าว่าง');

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
        setAddress('');
        setOrders(prev => [newOrder, ...prev]);
    };

    return (
        <div className="max-w-6xl mx-auto py-8 px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <section className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">ตะกร้าของฉัน</h1>
                    <p className="text-sm text-gray-500">{cart.length} รายการ</p>
                </div>

                {cart.length === 0 ? (
                    <Card className="p-6 text-center text-gray-600">ตะกร้าว่าง — ไปเลือกซื้อสินค้าที่หน้า <a href="/products" className="text-blue-600 underline">สินค้า</a></Card>
                ) : (
                    cart.map(item => (
                        <Card key={item.product.id} className="p-4 flex items-center gap-4 hover:shadow-lg transition">
                            <img src={item.product.image} alt={item.product.name} className="w-28 h-28 object-cover rounded-lg" />
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">{item.product.name}</h3>
                                <p className="text-sm text-gray-600">ราคา: <span className="font-medium">{item.product.price} ฿</span></p>
                                <div className="mt-2 text-sm text-gray-600">
                                    {item.size && <span className="mr-3">ขนาด: <span className="font-medium">{item.size}</span></span>}
                                    {item.color && <span>สี: <span className="font-medium">{item.color}</span></span>}
                                </div>
                                <div className="flex items-center gap-3 mt-3">
                                    <button
                                        className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-md hover:bg-gray-200"
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    >
                                        −
                                    </button>
                                    <div className="px-3 py-1 bg-gray-50 rounded-md border">{item.quantity}</div>
                                    <button
                                        className="w-9 h-9 flex items-center justify-center bg-gray-100 rounded-md hover:bg-gray-200"
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    >
                                        +
                                    </button>
                                    <button
                                        className="ml-4 text-sm text-red-600 hover:underline"
                                        onClick={() => removeFromCart(item.id)}
                                    >
                                        ลบ
                                    </button>
                                </div>
                                <p className="mt-3 text-sm text-gray-700">รวม: <span className="font-semibold">{item.product.price * item.quantity} ฿</span></p>
                            </div>
                        </Card>
                    ))
                )}

                <div className="mt-4">
                    <h2 className="text-2xl font-semibold mb-2">สั่งซื้อ</h2>
                    <Card className="p-4">
                        <p className="font-semibold text-lg">ยอดรวม: <span className="text-green-600">{getTotal()} ฿</span></p>
                        <div className="mt-3">
                            <label className="block text-sm font-medium">ที่อยู่สำหรับจัดส่ง</label>
                            <textarea
                                value={address}
                                onChange={e => setAddress(e.target.value)}
                                className="w-full mt-2 border rounded p-2 focus:ring-2 focus:ring-blue-200"
                                rows={4}
                                placeholder="ที่อยู่, เบอร์โทร"
                            />
                        </div>
                        <div className="mt-4">
                            <Button onClick={handlePlaceOrder} disabled={cart.length === 0} className="w-full">
                                สั่งซื้อและชำระเงิน
                            </Button>
                        </div>
                    </Card>
                </div>
            </section>

            <aside className="space-y-4">
                <div className="sticky top-24">
                    <h2 className="text-2xl font-semibold">คำสั่งซื้อที่ผ่านมา</h2>
                    {user ? (
                        orders.length === 0 ? (
                            <Card className="p-4">ยังไม่มีคำสั่งซื้อ</Card>
                        ) : (
                            orders.map(o => (
                                <Card key={o.id} className="p-4 hover:shadow-md">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold">ออเดอร์ #{o.id}</p>
                                            <p className="text-sm text-gray-500">{o.date.toLocaleString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm">สถานะ</p>
                                            <p className="font-semibold text-sm">{o.status}</p>
                                            <p className="text-sm text-gray-600">{o.total} ฿</p>
                                        </div>
                                    </div>
                                </Card>
                            ))
                        )
                    ) : (
                        <Card className="p-4">กรุณาเข้าสู่ระบบเพื่อดูคำสั่งซื้อที่ผ่านมา</Card>
                    )}
                </div>
            </aside>
        </div>
    );
}
