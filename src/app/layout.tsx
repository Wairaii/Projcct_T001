import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';  // ← ต้องมีบรรทัดนี้!
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import { ProductProvider } from '@/contexts/ProductContext';
import Navbar from '@/components/UI/Navbar';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'T-Shirt Store',
  description: 'E-Commerce T-Shirt Store',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className={inter.className}>
        <AuthProvider>
          <CartProvider>
            <ProductProvider>
              <Navbar />
              <main className="min-h-screen">{children}</main>
            </ProductProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}