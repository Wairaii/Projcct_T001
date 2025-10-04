'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { ShoppingCartIcon, UserIcon, ArrowRightEndOnRectangleIcon } from '@heroicons/react/24/outline';
import Button from '@/components/UI/Button';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { cart } = useCart();
    const totalCount = cart.reduce((s, it) => s + it.quantity, 0);
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="backdrop-blur-md bg-white/80 border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <Link href="/" className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        T-Shirt Store
                    </Link>
                    <div className="hidden md:flex items-center space-x-6">
                        <Link href="/products" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">สินค้า</Link>
                        {user && (
                            <>
                                {user.role === 'admin' && (
                                    <Link href="/admin/add-product" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">เพิ่มสินค้า</Link>
                                )}
                                <Link href="/order" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">ออเดอร์</Link>
                                <Link href="/order" className="flex items-center space-x-2 bg-blue-50 hover:bg-blue-100 p-2 rounded-full transition">
                                    <ShoppingCartIcon className="h-5 w-5 text-blue-600" />
                                    <span className="text-sm font-semibold text-blue-600">{totalCount}</span>
                                </Link>
                                <Button variant="secondary" size="sm" onClick={logout}>
                                    <ArrowRightEndOnRectangleIcon className="h-4 w-4 mr-2" />
                                    ออกจากระบบ
                                </Button>
                            </>
                        )}
                        {!user && (
                            <Link href="/login">
                                <Button size="md" variant="primary">
                                    <UserIcon className="h-4 w-4 mr-2" />
                                    เข้าสู่ระบบ
                                </Button>
                            </Link>
                        )}
                    </div>
                    <button
                        className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span className="sr-only">Open main menu</span>
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
                {isOpen && (
                    <div className="md:hidden pb-4 space-y-1 px-2 pt-2">
                        <Link
                            href="/products"
                            className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50"
                        >
                            สินค้า
                        </Link>
                        {/* เพิ่ม menu อื่นๆ ถ้าต้องการ */}
                    </div>
                )}
            </div>
        </nav>
    );
}