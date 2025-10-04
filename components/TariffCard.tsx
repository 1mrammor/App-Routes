'use client';

import Link from 'next/link';
import type { Tariff } from '@/lib/tariffs';

export default function TariffCard({ tariff }: { tariff: Tariff }) {
    return (
        <Link href={`/buy/${tariff.period}`} className="card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
            {tariff.tag && (
                <div style={{ float: 'right', background: 'rgba(139,92,246,.2)', color: '#c4b5fd', padding: '2px 8px', borderRadius: 8, fontSize: 12 }}>
                    {tariff.tag}
                </div>
            )}
            <h3 style={{ margin: '4px 0 8px' }}>{tariff.title}</h3>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#a78bfa' }}>
                {tariff.price.toLocaleString('ru-RU')} ₽
            </div>
            <div className="muted" style={{ marginTop: 4 }}>
                Первая покупка: {tariff.firstPurchasePrice.toLocaleString('ru-RU')} ₽ (−10%)
            </div>
            <ul style={{ marginTop: 10, paddingLeft: 18 }}>
                {tariff.features.slice(0, 2).map(f => <li key={f}>{f}</li>)}
            </ul>
        </Link>
    );
}
