export interface Product {
    id: string;
    name: string;
    price: number;
    size: string[];
    color: string[];
    image: string;
    description: string;
}

export interface Order {
    id: string;
    userId: string;
    products: { productId: string; quantity: number }[];
    total: number;
    status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
    address: string;
    date: Date;
}

export let mockProducts: Product[] = [  // ใช้ let เพื่อ admin สามารถ push ได้
    {
        id: '1',
        name: 'Cool T-Shirt Red',
        price: 299,
        size: ['S', 'M', 'L'],
        color: ['Red', 'Blue'],
        image: '/images/RedShirt.jpg',
        description: 'สบายๆ สไตล์สตรีท',
    },
    {
        id: '2',
        name: 'Graphic Tee Blue',
        price: 399,
        size: ['M', 'L', 'XL'],
        color: ['Blue', 'Black'],
        image: '/images/BlueShirt.jpg',
        description: 'ดีไซน์กราฟิกเท่ๆ',
    },
    // เพิ่มอีก 3 ตัวเพื่อ test
    {
        id: '3',
        name: 'Vintage Tee',
        price: 249,
        size: ['S', 'M'],
        color: ['White', 'Gray'],
        image: '/images/VintageShirt.jpg',
        description: 'สไตล์วินเทจคลาสสิก',
    },
];

export let mockOrders: Order[] = [];  // let เพื่อ admin จัดการ

// Persistence helpers for orders
const ORDERS_KEY = 'mock_orders_v1';

function reviveOrderDates(arr: any[]): Order[] {
    return arr.map(a => ({ ...a, date: new Date(a.date) }));
}

export function loadOrders(): Order[] {
    try {
        const raw = localStorage.getItem(ORDERS_KEY);
        if (!raw) return mockOrders;
        const parsed = JSON.parse(raw);
        return reviveOrderDates(parsed);
    } catch (e) {
        console.error('loadOrders error', e);
        return mockOrders;
    }
}

export function saveOrders(orders: Order[]) {
    try {
        localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {
        console.error('saveOrders error', e);
    }
}

export function addOrder(order: Order) {
    const current = loadOrders();
    current.push(order);
    saveOrders(current);
}