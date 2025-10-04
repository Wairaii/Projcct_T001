'use client';
import { useState } from 'react';
import { mockOrders, Order } from '@/lib/mockData';
import { useAuth } from '@/contexts/AuthContext';

export default function OrderManagement() {
    const { user } = useAuth();
    const [orders] = useState(mockOrders);

    if (user?.role !== 'admin') return <div>ไม่มีสิทธิ์</div>;

    const updateStatus = (orderId: string, newStatus: Order['status']) => {
        const order = orders.find(o => o.id === orderId);
        if (order) order.status = newStatus;
    };

    const deleteOrder = (orderId: string) => {
        // Mock delete
        mockOrders.splice(mockOrders.findIndex(o => o.id === orderId), 1);
    };

    return (
        <div className="max-w-6xl mx-auto py-8 px-4">
            <h1 className="text-3xl font-bold mb-6">จัดการออเดอร์</h1>
            <div className="overflow-x-auto">
                <table className="min-w-full bg-white border">
                    <thead>
                        <tr>
                            <th className="px-4 py-2 border">ID</th>
                            <th className="px-4 py-2 border">ผู้ใช้</th>
                            <th className="px-4 py-2 border">รวม</th>
                            <th className="px-4 py-2 border">สถานะ</th>
                            <th className="px-4 py-2 border">จัดการ</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order: Order) => (
                            <tr key={order.id}>
                                <td className="px-4 py-2 border">{order.id}</td>
                                <td className="px-4 py-2 border">{order.userId}</td>
                                <td className="px-4 py-2 border">{order.total}</td>
                                <td className="px-4 py-2 border">
                                    <select
                                        defaultValue={order.status}
                                        onChange={(e) => updateStatus(order.id, e.target.value as Order['status'])}
                                        className="border p-1"
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </td>
                                <td className="px-4 py-2 border">
                                    <button onClick={() => deleteOrder(order.id)} className="text-red-600">ลบ</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}