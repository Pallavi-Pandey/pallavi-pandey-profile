"use client";

import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

// Counts from 0 to `to` the first time it scrolls into view
const CountUp = ({ to, suffix = '' }: { to: number; suffix?: string }) => {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '-40px' });
    const reduce = useReducedMotion();
    const [value, setValue] = useState(0);

    useEffect(() => {
        if (!inView || reduce) return;
        const controls = animate(0, to, {
            duration: 1.6,
            delay: 0.6,
            ease: [0.16, 1, 0.3, 1],
            onUpdate: (v) => setValue(Math.round(v)),
        });
        return () => controls.stop();
    }, [inView, reduce, to]);

    return (
        <span ref={ref} className="tabular-nums">
            {reduce ? to : value}
            {suffix}
        </span>
    );
};

export default CountUp;
