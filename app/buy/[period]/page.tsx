import Link from 'next/link';
import { getTariff } from '@/lib/tariffs';

export default function TariffPage({ params }: { params: { period: string } }) {
    const tariff = getTariff(params.period as any);
    if (!tariff) {
        // На этапе отладки лучше вернуть заглушку, а не notFound()
        return (
            <main className="container">
                <h2>Тариф не найден</h2>
                <Link href="/" className="btn" style={{ marginTop: 10 }}>На главную</Link>
            </main>
        );
    }

    return (
        <main className="container">
            <div className="card" style={{ padding: 24 }}>
                <h2 style={{ margin: '0 0 10px' }}>{tariff.title} · MRAMMOR VPN</h2>
                <div style={{ fontSize: 36, fontWeight: 900, color: '#a78bfa' }}>
                    {tariff.price.toLocaleString('ru-RU')} ₽
                </div>
                <div className="muted" style={{ marginBottom: 10 }}>
                    Первая покупка: {tariff.firstPurchasePrice.toLocaleString('ru-RU')} ₽ (−10%)
                </div>

                <ul style={{ paddingLeft: 18 }}>
                    {tariff.features.map(f => <li key={f}>{f}</li>)}
                </ul>

                <div style={{ marginTop: 16 }}>
                    <a
                        href="https://t.me/mrammor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                    >
                        Купить в Telegram
                    </a>
                </div>
            </div>

            <div style={{ marginTop: 14 }}>
                <Link href="/" className="muted" style={{ textDecoration: 'underline' }}>← вернуться на главную</Link>
            </div>
        </main>
    );
}
