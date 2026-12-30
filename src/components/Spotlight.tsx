"use client";

import { useEffect } from 'react';

// One pointer listener for the whole page: it moves the glow behind the cursor
// and the light inside whichever .spotlight card is under it.
const Spotlight = () => {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (window.matchMedia('(hover: none)').matches) return;

        const glow = document.getElementById('cursor-glow');
        let frame = 0;

        const onMove = (e: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                if (glow) {
                    glow.style.opacity = '1';
                    glow.style.transform = `translate3d(${e.clientX - 300}px, ${e.clientY - 300}px, 0)`;
                }
                const card = (e.target as Element | null)?.closest?.('.spotlight') as HTMLElement | null;
                if (card) {
                    const r = card.getBoundingClientRect();
                    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                    card.style.setProperty('--my', `${e.clientY - r.top}px`);
                }
            });
        };

        window.addEventListener('pointermove', onMove, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener('pointermove', onMove);
        };
    }, []);

    return (
        <div
            id="cursor-glow"
            aria-hidden="true"
            className="pointer-events-none fixed top-0 left-0 -z-10 h-[600px] w-[600px] rounded-full opacity-0 transition-opacity duration-500 bg-[radial-gradient(circle,rgba(129,140,248,0.09),rgba(45,212,191,0.04)_35%,transparent_60%)]"
        />
    );
};

export default Spotlight;
