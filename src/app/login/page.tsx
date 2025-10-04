'use client';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/UI/Button';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const [error, setError] = useState('');
    const { login, register } = useAuth();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const success = isLogin ? login(email, password) : register(email, password);
        if (success) {
            router.push('/');
        } else {
            setError('Email หรือ Password ผิด');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
                <div>
                    <h2 className="mt-6 text-3xl font-bold text-center text-gray-900">{isLogin ? 'เข้าสู่ระบบ' : 'สมัครสมาชิก'}</h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            required
                        />
                        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
                    </div>
                    <Button type="submit" variant="primary" size="lg" className="w-full">
                        {isLogin ? 'เข้าสู่ระบบ' : 'สมัคร'}
                    </Button>
                </form>
                <div className="text-center">
                    <button
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-blue-600 hover:text-blue-500 font-medium transition-colors"
                    >
                        {isLogin ? 'สมัครสมาชิกใหม่?' : 'มีบัญชีแล้ว? เข้าสู่ระบบ'}
                    </button>
                </div>
                <p className="text-xs text-gray-500 text-center mt-4">ทดสอบ: admin@admin.com / 123 สำหรับแอดมิน</p>
            </div>
        </div>
    );
}