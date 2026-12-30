"use client";

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

// Cycles through words, each one sliding up and blurring in
const RotatingWord = ({ words, interval = 2400 }: { words: string[]; interval?: number }) => {
    const [i, setI] = useState(0);
    const reduce = useReducedMotion();

    useEffect(() => {
        if (reduce) return;
        const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
        return () => clearInterval(id);
    }, [reduce, words.length, interval]);

    return (
        <span className="relative inline-flex overflow-hidden align-bottom pb-[0.1em] -mb-[0.1em]">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={words[i]}
                    initial={{ y: '100%', opacity: 0, filter: 'blur(6px)' }}
                    animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ y: '-100%', opacity: 0, filter: 'blur(6px)' }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="text-gradient font-medium whitespace-nowrap"
                >
                    {words[i]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

export default RotatingWord;
