import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface CardProps {
    className?: string;
    children: ReactNode;
}

export default function Card({ className, children }: CardProps) {
    return (
        <div
            className={cn(
                'bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1',
                className
            )}
        >
            {children}
        </div>
    );
}