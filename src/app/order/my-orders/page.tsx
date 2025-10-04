"use client";
import { useEffect, useState } from 'react';
import { loadOrders, Order } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';

export default function MyOrdersPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);

    useEffect(() => {
        const all = loadOrders();
        if (user) setOrders(all.filter(o => o.userId === user.id));
    }, [user]);

    if (!user) return <div className="p-6">กรุณาเข้าสู่ระบบเพื่อดูคำสั่งซื้อของคุณ</div>;
    if (orders.length === 0) return <div className="p-6">คุณยังไม่มีออเดอร์</div>;

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold mb-6">ออเดอร์ของฉัน</h1>
            <div className="space-y-4">
                {orders.map(order => (
                    <div key={order.id} className="bg-white p-4 rounded shadow">
                        <p className="font-semibold">ออเดอร์ #{order.id}</p>
                        <p className="text-sm text-gray-600">วันที่: {order.date.toLocaleString()}</p>
                        <p>สถานะ: {order.status}</p>
                        <p>รวม: {order.total} บาท</p>
                        <p className="text-sm">ที่อยู่: {order.address}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
