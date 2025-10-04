'use client';

import Modal from '@/components/Modal';
import { getTariff } from '@/lib/tariffs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function TariffModal({
                                        params
                                    }: {
    params: { period: string };
}) {
    const router = useRouter();
    const tariff = getTariff(params.period as any);

    // если по slug нет тарифа, возвращаемся назад
    useEffect(() => {
        if (!tariff) router.back();
    }, [tariff, router]);

    if (!tariff) return null;

    return (
        <Modal>
            <div>
                <h2 style={{ marginTop: 0 }}>
                    {tariff.title} · MRAMMOR VPN
                </h2>
                <div style={{ fontSize: 32, fontWeight: 900, color: '#a78bfa' }}>
                    {tariff.price.toLocaleString('ru-RU')} ₽
                </div>
                <div className="muted" style={{ marginBottom: 10 }}>
                    Первая покупка: {tariff.firstPurchasePrice.toLocaleString('ru-RU')} ₽ (−10%)
                </div>
                <ul style={{ paddingLeft: 18 }}>
                    {tariff.features.map(f => <li key={f}>{f}</li>)}
                </ul>
                <div style={{ marginTop: 14 }}>
                    <a
                        href="https://t.me/mrammor"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                        style={{ width: '100%', textAlign: 'center' }}
                    >
                        Купить в Telegram
                    </a>
                </div>
            </div>
        </Modal>
    );
}
