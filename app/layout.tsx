import './globals.css';

export const metadata = {
    title: 'MRAMMOR VPN',
    description: 'Тарифы и модальные карточки на App Router'
};

export default function RootLayout({
                                       children,
                                       modal
                                   }: {
    children: React.ReactNode;
    modal: React.ReactNode;
}) {
    return (
        <html lang="ru">
        <body>
        {children}
        {modal /* слот для перехваченных маршрутов */}
        </body>
        </html>
    );
}
