import Image from 'next/image';
import Link from 'next/link';
import Button from '@/components/UI/Button';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 py-32">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative max-w-6xl mx-auto px-4 text-center text-white">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
                    ยินดีต้อนรับสู่<br className="sm:hidden" /> Shirt Store
                </h1>
                <p className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto opacity-90">
                    คอลเลคชั่นเสื้อยืดสุดเท่ รอคุณอยู่! ออกแบบด้วยสไตล์มินิมอล ทันสมัย
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                    <Link href="/products">
                        <Button variant="primary" size="lg" className="group">
                            ช้อปคอลเลคชั่นใหม่
                            <ArrowRightIcon className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </Button>
                    </Link>
                    <Button variant="secondary" size="lg">ดูโปรโมชั่น</Button>
                </div>
                <div className="relative h-96 md:h-[500px] mx-auto rounded-2xl overflow-hidden shadow-2xl">
                    <Image
                        src="/images/SigilNewCollection.jpg"  // เปลี่ยนเป็นรูปจริงของคุณ
                        alt="Augusta Test"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}