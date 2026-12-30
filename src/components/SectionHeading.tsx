"use client";

import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

type Props = {
    index: string;
    label: string;
    title: ReactNode;
    description?: string;
    action?: ReactNode;
};

const ease = [0.16, 1, 0.3, 1] as const;

// One heading style for every section. On first view the index line draws in,
// the title rises out of a mask, and the note or action fades up after it.
const SectionHeading = ({ index, label, title, description, action }: Props) => (
    <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16"
    >
        <div className="space-y-4">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">
                <span className="text-gradient font-bold">{index}</span>
                <motion.span
                    variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8, ease } } }}
                    className="h-px w-10 bg-accent-gradient origin-left"
                />
                <motion.span variants={{ hidden: { opacity: 0, x: -8 }, show: { opacity: 1, x: 0, transition: { delay: 0.3, duration: 0.6, ease } } }}>
                    {label}
                </motion.span>
            </p>
            <h2 className="overflow-hidden pb-1 text-4xl md:text-6xl font-bold tracking-tight text-white">
                <motion.span
                    className="block"
                    variants={{ hidden: { y: '110%' }, show: { y: 0, transition: { delay: 0.1, duration: 0.9, ease } } }}
                >
                    {title}
                </motion.span>
            </h2>
        </div>
        {(description || action) && (
            <motion.div variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { delay: 0.4, duration: 0.7, ease } } }}>
                {description && <p className="text-text-muted max-w-sm md:text-right leading-relaxed">{description}</p>}
                {action}
            </motion.div>
        )}
    </motion.div>
);

export default SectionHeading;
