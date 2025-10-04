'use client';
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types';

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => boolean;
    register: (email: string, password: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    useEffect(() => {
        // Load from localStorage on mount
        const storedUser = localStorage.getItem('user');
        if (storedUser) setUser(JSON.parse(storedUser));
    }, []);

    const login = (email: string, password: string): boolean => {
        if (password === '123') {
            const role = email === 'admin@admin.com' ? 'admin' : 'user';
            const newUser: User = { id: email, email, role };
            setUser(newUser);
            localStorage.setItem('user', JSON.stringify(newUser));
            return true;
        }
        return false;
    };

    const register = (email: string, password: string): boolean => {
        if (localStorage.getItem(email)) return false;  // Already exists
        const role = 'user';
        const newUser: User = { id: email, email, role };
        setUser(newUser);
        localStorage.setItem(email, JSON.stringify(newUser));
        localStorage.setItem('user', JSON.stringify(newUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.clear();
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};