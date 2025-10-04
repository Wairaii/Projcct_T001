import Hero from '@/components/UI/Hero';
import Button from '@/components/UI/Button';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <Hero />
      <section className="py-20 bg-gradient-to-r from-indigo-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent animate-fade-in">
            โปรโมชั่นพิเศษ!
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            ซื้อ 2 ตัวลด 10% – สั่งเลยวันนี้เพื่อลุคสุดเท่!
          </p>
          <Link href="/products">
            <Button size="lg" className="mx-auto">
              ช้อปเลย
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}