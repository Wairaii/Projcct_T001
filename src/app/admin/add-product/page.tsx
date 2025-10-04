'use client';
import { useState } from 'react';
import { mockProducts, Product } from '@/lib/mockData';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Button from '@/components/UI/Button';
import { cn } from '@/lib/utils';

export default function AddProduct() {
    const { user } = useAuth();
    const router = useRouter();
    const [formData, setFormData] = useState<Partial<Product>>({});
    const [error, setError] = useState<string>('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (user?.role !== 'admin') {
        router.push('/');
        return null;
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        // Validation
        if (!formData.name || !formData.price || !formData.size || !formData.color || !formData.image || !formData.description) {
            setError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
            setIsSubmitting(false);
            return;
        }

        if (typeof formData.price !== 'number' || formData.price <= 0) {
            setError('ราคาต้องเป็นตัวเลขที่มากกว่า 0');
            setIsSubmitting(false);
            return;
        }

        const imageUrl = (formData.image || '').toString();
        // Accept http(s) URLs or local paths starting with / or ./
        if (imageUrl && !(imageUrl.startsWith('http') || imageUrl.startsWith('/') || imageUrl.startsWith('./') || imageUrl.startsWith('../'))) {
            setError('URL รูปภาพต้องเป็นลิงก์ที่ถูกต้อง (เช่น https://...) หรือพาธรูปภาพภายในโปรเจค เช่น /images/xxx.jpg');
            setIsSubmitting(false);
            return;
        }

        // Parse arrays (trim and filter out empty entries)
        const sizeRaw = typeof formData.size === 'string' ? formData.size : '';
        const colorRaw = typeof formData.color === 'string' ? formData.color : '';
        const sizeArray = sizeRaw.split(',').map(s => s.trim().toUpperCase()).filter(Boolean);
        const colorArray = colorRaw.split(',').map(c => c.trim()).filter(Boolean);

        if (sizeArray.length === 0 || colorArray.length === 0) {
            setError('ไซส์และสีต้องมีอย่างน้อย 1 ตัว (คั่นด้วย comma)');
            setIsSubmitting(false);
            return;
        }

        const newProduct: Product = {
            id: Date.now().toString(),
            name: formData.name as string,
            price: formData.price as number,
            size: sizeArray,
            color: colorArray as string[],
            image: imageUrl,
            description: formData.description as string,
        };

        mockProducts.push(newProduct);
        setIsSubmitting(false);
        router.push('/products');
    };

    const handleInputChange = (field: keyof Partial<Product>) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, [field]: field === 'price' ? Number(value) : value }));
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
            <div className={cn(
                'max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-gray-200',
                'transform transition-all duration-300 hover:shadow-2xl'
            )}>
                <div className="text-center">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-2">
                        เพิ่มสินค้าใหม่
                    </h1>
                    <p className="text-gray-600">กรอกข้อมูลสินค้าเสื้อยืดของคุณ</p>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">ชื่อสินค้า</label>
                        <input
                            type="text"
                            placeholder="เช่น Cool T-Shirt Red"
                            onChange={handleInputChange('name')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">ราคา (บาท)</label>
                        <input
                            type="number"
                            min="0"
                            placeholder="299"
                            onChange={handleInputChange('price')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">ไซส์ (คั่นด้วย comma)</label>
                        <input
                            type="text"
                            placeholder="S,M,L"
                            onChange={handleInputChange('size')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">สี (คั่นด้วย comma)</label>
                        <input
                            type="text"
                            placeholder="Red,Blue"
                            onChange={handleInputChange('color')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">URL รูปภาพ</label>
                        <input
                            type="url"
                            placeholder="https://example.com/image.jpg"
                            onChange={handleInputChange('image')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">รายละเอียด</label>
                        <textarea
                            placeholder="คำอธิบายสินค้า..."
                            rows={4}
                            onChange={handleInputChange('description')}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                            required
                        />
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        className="w-full"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'กำลังเพิ่ม...' : 'เพิ่มสินค้า'}
                    </Button>
                </form>

                <div className="text-center text-sm text-gray-500">
                    <button
                        type="button"
                        onClick={() => router.push('/products')}
                        className="text-blue-600 hover:text-blue-500 font-medium transition-colors"
                    >
                        กลับไปหน้ารายการสินค้า
                    </button>
                </div>
            </div>
        </div>
    );
}