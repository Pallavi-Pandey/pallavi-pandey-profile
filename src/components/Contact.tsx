"use client";

import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Code, FileText, ArrowUpRight } from 'lucide-react';

const links = [
    { icon: Linkedin, label: "LinkedIn", value: "in/pallavi181", href: "https://www.linkedin.com/in/pallavi181/" },
    { icon: Github, label: "GitHub", value: "Pallavi-Pandey", href: "https://github.com/Pallavi-Pandey" },
    { icon: Code, label: "LeetCode", value: "u/Pallavi-Pandey", href: "https://leetcode.com/u/Pallavi-Pandey/" },
    { icon: FileText, label: "Résumé", value: "Download PDF", href: "/Pallavi_Pandey_Resume.pdf" },
];

const Contact = () => {
    return (
        <section id="contact" className="py-24 px-6 max-w-5xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="spotlight glass rounded-[2rem] border border-white/10 p-8 md:p-14 text-center space-y-10"
            >
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-5xl font-bold">Let&apos;s <span className="text-gradient">work together</span></h2>
                    <p className="text-text-muted max-w-xl mx-auto">
                        Open to full-time roles, collaborations, and training engagements in AI, data science, and backend engineering. The fastest way to reach me is email.
                    </p>
                </div>

                <a
                    href="mailto:pallavipandey181@gmail.com"
                    className="shine inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-base md:text-lg hover:bg-neutral-300 transition-colors"
                >
                    <Mail size={20} /> pallavipandey181@gmail.com
                </a>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-left">
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/25 hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-3 text-text-muted group-hover:text-white transition-colors">
                                <link.icon size={18} />
                                <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-sm font-bold text-white">{link.label}</p>
                            <p className="text-xs text-text-muted truncate">{link.value}</p>
                        </a>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Contact;
