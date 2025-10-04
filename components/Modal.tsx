'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';

export default function Modal({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const id = setTimeout(() => el.classList.add('show'), 10);
        return () => clearTimeout(id);
    }, []);

    function closeOnBackdrop(e: React.MouseEvent<HTMLDivElement>) {
        if (e.target === e.currentTarget) router.back();
    }

    return (
        <div className="modal-backdrop" onClick={closeOnBackdrop}>
            <div ref={ref} className="modal-content">{children}</div>
        </div>
    );
}
