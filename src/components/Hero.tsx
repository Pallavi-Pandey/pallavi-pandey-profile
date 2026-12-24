"use client";

import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin, Mail, Code, FileText } from 'lucide-react';

const socials = [
    { icon: Github, href: "https://github.com/Pallavi-Pandey", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/pallavi181/", label: "LinkedIn" },
    { icon: Code, href: "https://leetcode.com/u/Pallavi-Pandey/", label: "LeetCode" },
    { icon: Mail, href: "mailto:pallavipandey181@gmail.com", label: "Email" },
];

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 pt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-4xl w-full text-center space-y-8"
            >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-muted text-xs font-mono mb-4">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-white opacity-60"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                    </span>
                    Available for new opportunities
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
                    Pallavi <span className="text-gradient">Pandey</span>
                </h1>

                <p className="text-xl md:text-2xl text-text-muted max-w-2xl mx-auto leading-relaxed">
                    <span className="text-white">Full Stack Engineer</span> building the future with <span className="text-white">Generative AI</span>, <span className="text-white">LLMs</span>, and intelligent <span className="text-white">Data Systems</span>.
                </p>

                <div className="flex flex-wrap justify-center items-center gap-4 mt-8">
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#projects"
                        className="bg-white text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-neutral-300 transition-colors"
                    >
                        View Projects <ArrowRight size={18} />
                    </motion.a>

                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="/Pallavi_Pandey_Resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-8 py-3 rounded-full font-bold flex items-center gap-2 border border-white/20 text-white hover:bg-white/10 transition-colors"
                    >
                        <FileText size={18} /> Résumé
                    </motion.a>

                    <div className="flex items-center gap-3">
                        {socials.map((social) => {
                            const external = social.href.startsWith('http');
                            return (
                                <motion.a
                                    key={social.label}
                                    whileHover={{ y: -4 }}
                                    href={social.href}
                                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                    className="p-3 rounded-full glass border border-white/5 text-text-muted hover:text-white hover:border-white/30 transition-colors"
                                    aria-label={social.label}
                                >
                                    <social.icon size={20} />
                                </motion.a>
                            );
                        })}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
