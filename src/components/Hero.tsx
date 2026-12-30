"use client";

import { motion, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Code, FileText, MapPin, ArrowDown } from 'lucide-react';
import CountUp from './CountUp';
import HeroArt from './HeroArt';
import RotatingWord from './RotatingWord';

const socials = [
    { icon: Github, href: "https://github.com/Pallavi-Pandey", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/pallavi181/", label: "LinkedIn" },
    { icon: Code, href: "https://leetcode.com/u/Pallavi-Pandey/", label: "LeetCode" },
    { icon: Mail, href: "mailto:pallavipandey181@gmail.com", label: "Email" },
];

const stats = [
    { value: 4, suffix: "+", label: "Years building" },
    { value: 15, suffix: "", label: "Projects" },
    { value: 8, suffix: "", label: "Talks & courses" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
};

// Each line of the name rises out of its own mask
const line: Variants = {
    hidden: { y: '105%' },
    show: { y: 0, transition: { duration: 1.1, ease } },
};

const Hero = () => {
    // Name drifts up and fades slightly as you scroll past the hero
    const reduce = useReducedMotion();
    const { scrollY } = useScroll();
    const nameY = useTransform(scrollY, [0, 600], [0, -80]);
    const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.25]);

    return (
        <section id="home" className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 overflow-hidden">
            <HeroArt />
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                style={reduce ? undefined : { opacity: heroOpacity }}
                className="max-w-6xl w-full mx-auto md:px-6"
            >
                <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-muted text-xs font-mono">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-60"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal"></span>
                        </span>
                        Available for new opportunities
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-text-muted">
                        <MapPin size={12} /> Bengaluru, India
                    </span>
                </motion.div>

                <motion.h1
                    style={reduce ? undefined : { y: nameY }}
                    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
                    className="text-6xl sm:text-7xl md:text-[8.5rem] font-bold tracking-[-0.04em] leading-[0.95] text-white"
                >
                    <span className="block overflow-hidden pb-[0.06em]">
                        <motion.span variants={line} className="block">Pallavi</motion.span>
                    </span>
                    <span className="block overflow-hidden pb-[0.08em]">
                        <motion.span variants={line} className="block text-gradient pr-2">Pandey.</motion.span>
                    </span>
                </motion.h1>

                <div className="mt-10 grid md:grid-cols-[1.4fr_1fr] gap-10 md:gap-16 items-end">
                    <div className="space-y-8">
                        <motion.p variants={fadeUp} className="text-lg md:text-2xl text-text-muted max-w-xl leading-relaxed">
                            <span className="text-white">Full Stack Engineer</span> building{' '}
                            <RotatingWord words={["Generative AI apps", "RAG pipelines", "voice agents", "data systems", "LLM workflows"]} />
                            <span className="block mt-1">IIT Madras Data Science graduate.</span>
                        </motion.p>

                        <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
                            <motion.a
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                href="#projects"
                                className="shine group bg-white text-black px-7 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-neutral-200 transition-colors"
                            >
                                View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                                href="/Pallavi_Pandey_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-7 py-3 rounded-full font-bold flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 hover:border-white/40 transition-colors"
                            >
                                <FileText size={18} /> Résumé
                            </motion.a>

                            <div className="flex items-center gap-2 sm:ml-2">
                                {socials.map((social, i) => {
                                    const external = social.href.startsWith('http');
                                    return (
                                        <motion.a
                                            key={social.label}
                                            initial={{ opacity: 0, scale: 0.6 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.9 + i * 0.07, type: 'spring', stiffness: 300, damping: 18 }}
                                            whileHover={{ y: -3 }}
                                            href={social.href}
                                            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                            className="p-3 rounded-full border border-white/10 text-text-muted hover:text-white hover:border-white/30 hover:bg-white/5 transition-colors"
                                            aria-label={social.label}
                                        >
                                            <social.icon size={18} />
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>

                    <motion.dl variants={fadeUp} className="relative grid grid-cols-3">
                        <motion.span
                            aria-hidden="true"
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ delay: 0.7, duration: 1.2, ease }}
                            className="absolute top-0 left-0 right-0 h-px bg-accent-gradient opacity-60 origin-left"
                        />
                        {stats.map((stat, i) => (
                            <div key={stat.label} className={`pt-5 flex flex-col-reverse ${i > 0 ? 'pl-5 border-l border-white/10' : ''}`}>
                                <dt className="mt-1 text-xs text-text-muted">{stat.label}</dt>
                                <dd className={`text-3xl md:text-4xl font-bold tracking-tight ${["text-accent-indigo", "text-accent-teal", "text-accent-amber"][i]}`}>
                                    <CountUp to={stat.value} suffix={stat.suffix} />
                                </dd>
                            </div>
                        ))}
                    </motion.dl>
                </div>
            </motion.div>

            <motion.a
                href="#about"
                aria-label="Scroll to About"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 0.8 }}
                className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-text-muted hover:text-white transition-colors"
            >
                <ArrowDown size={14} className="animate-bounce motion-reduce:animate-none" /> Scroll
            </motion.a>
        </section>
    );
};

export default Hero;
