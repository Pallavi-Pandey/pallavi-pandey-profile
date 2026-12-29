"use client";

import { motion, useScroll, useSpring } from 'framer-motion';

// Thin bar along the top edge that fills as the page scrolls
const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    return (
        <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-white/20 via-white to-white/20 z-[60]"
        />
    );
};

export default ScrollProgress;
