'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useProducts } from '@/contexts/ProductContext';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';
import Card from '@/components/UI/Card';
import Button from '@/components/UI/Button';
import { Product } from '@/lib/mockData';

export default function ProductList() {
    const { filteredProducts, setFilter } = useProducts();
    const [size, setSize] = useState('');
    const [maxPrice, setMaxPrice] = useState(0);
    const [color, setColor] = useState('');

    const handleFilter = () => setFilter(size || undefined, maxPrice || undefined, color || undefined);

    const resetFilter = () => {
        setSize(''); setMaxPrice(0); setColor(''); setFilter();
    };

    return (
        <div className="min-h-screen py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                        รายการสินค้า
                    </h1>
                    <Button variant="secondary" onClick={resetFilter} size="sm">
                        ล้างตัวกรอง
                    </Button>
                </div>

                {/* Filter Bar */}
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-gray-200">
                    <div className="flex flex-wrap gap-4 items-end justify-center">
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <FunnelIcon className="h-4 w-4 mr-1" />
                                ไซส์
                            </label>
                            <input
                                placeholder="S / M / L"
                                value={size}
                                onChange={(e) => setSize(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-gray-700 mb-2">ราคาสูงสุด</label>
                            <input
                                type="number"
                                placeholder="0 - 1000"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(Number(e.target.value))}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <div className="flex-1 min-w-[150px]">
                            <label className="block text-sm font-medium text-gray-700 mb-2">สี</label>
                            <input
                                placeholder="Red / Blue"
                                value={color}
                                onChange={(e) => setColor(e.target.value)}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                        <Button onClick={handleFilter} className="flex items-center gap-2">
                            <MagnifyingGlassIcon className="h-5 w-5" />
                            ค้นหา
                        </Button>
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredProducts.map((product: Product) => (
                        <Link key={product.id} href={`/products/${product.id}`}>
                            <Card>
                                <div className="relative overflow-hidden">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded-full text-xs">
                                        {product.color[0]}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                                    <p className="text-2xl font-semibold text-green-600 mb-4">{product.price} บาท</p>
                                    <div className="flex items-center justify-between text-sm text-gray-500">
                                        <span>ไซส์: {product.size[0]}</span>
                                        <Button variant="primary" size="sm" className="w-full mt-2">เพิ่มลงตะกร้า</Button>
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
                {filteredProducts.length === 0 && (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">ไม่พบสินค้าที่ตรงกับตัวกรอง</p>
                    </div>
                )}
            </div>
        </div>
    );
}