import TariffCard from '@/components/TariffCard';
import { tariffs } from '@/lib/tariffs';
import Link from 'next/link';

export default function Home() {
    return (
        <main className="container">
            <h1 style={{ fontSize: 40, margin: '8px 0 20px' }}>Тарифы</h1>

            <div className="grid">
                {tariffs.map(t => <TariffCard key={t.period} tariff={t} />)}
            </div>

            <div style={{ textAlign: 'center', marginTop: 28 }}>
                <Link href="/buy/month" className="btn">Попробовать бесплатно 7 дней</Link>
                <div className="muted" style={{ marginTop: 6 }}>7 дней бесплатно · без ограничений</div>
            </div>
        </main>
    );
}
