'use client';
import { mockOrders, Order } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';

export default function MyOrders() {
    const { user } = useAuth();
    const userOrders = mockOrders.filter(order => order.userId === user?.id);

    return (
        <div className="max-w-4xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold mb-6">ออเดอร์ของฉัน</h1>
            <div className="space-y-4">
                {userOrders.map((order: Order) => (
                    <div key={order.id} className="bg-white p-4 rounded shadow">
                        <p>ออเดอร์ #{order.id}</p>
                        <p>วันที่: {order.date.toLocaleDateString()}</p>
                        <p>สถานะ: {order.status}</p>
                        <p>รวม: {order.total} บาท</p>
                        <p>ที่อยู่: {order.address}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}