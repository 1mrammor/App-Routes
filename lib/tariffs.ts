export type TariffPeriod = 'week' | 'month' | 'three-months' | 'half-year' | 'year';

export interface Tariff {
    period: TariffPeriod;
    title: string;
    price: number;
    firstPurchasePrice: number;
    features: string[];
    tag?: string;
}

export const tariffs: Tariff[] = [
    {
        period: 'week',
        title: 'Неделя',
        price: 100,
        firstPurchasePrice: 90,
        features: ['Гигабитный канал', 'Любые устройства', 'AmneziaWG', 'Безлимитный трафик'],
        tag: 'Старт'
    },
    {
        period: 'month',
        title: 'Месяц',
        price: 180,
        firstPurchasePrice: 162,
        features: ['Гигабитный канал', 'Любые устройства', 'AmneziaWG', 'Безлимитный трафик'],
        tag: 'Популярный'
    },
    {
        period: 'three-months',
        title: 'Три месяца',
        price: 420,
        firstPurchasePrice: 378,
        features: ['Гигабитный канал', 'Любые устройства', 'AmneziaWG', 'Безлимитный трафик']
    },
    {
        period: 'half-year',
        title: 'Полгода',
        price: 800,
        firstPurchasePrice: 720,
        features: ['Гигабитный канал', 'Любые устройства', 'AmneziaWG', 'Безлимитный трафик']
    },
    {
        period: 'year',
        title: 'Год',
        price: 1500,
        firstPurchasePrice: 1350,
        features: ['Гигабитный канал', 'Любые устройства', 'AmneziaWG', 'Безлимитный трафик'],
        tag: 'Выгодно'
    }
];

export function getTariff(period: TariffPeriod) {
    return tariffs.find(t => t.period === period);
}
