"use client";

import { useEffect, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
    Mail, Github, Linkedin, Code, FileText, ArrowUpRight, Copy, Check,
    Clock3, MapPin, Briefcase, Handshake, Presentation, ChartColumn, Twitter,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { accentAt, accentStyle } from './accents';

const EMAIL = "pallavipandey181@gmail.com";

const openTo = [
    { icon: Briefcase, title: "Full-time roles", text: "Backend, AI and full stack engineering" },
    { icon: Handshake, title: "Collaborations", text: "AI products, RAG systems and freelance builds" },
    { icon: Presentation, title: "Training & workshops", text: "Generative AI, data analysis and distributed systems" },
];

const links = [
    { icon: Linkedin, label: "LinkedIn", value: "in/pallavi181", href: "https://www.linkedin.com/in/pallavi181/" },
    { icon: Github, label: "GitHub", value: "Pallavi-Pandey", href: "https://github.com/Pallavi-Pandey" },
    { icon: Code, label: "LeetCode", value: "u/Pallavi-Pandey", href: "https://leetcode.com/u/Pallavi-Pandey/" },
    { icon: ChartColumn, label: "Kaggle", value: "pallavi023", href: "https://www.kaggle.com/pallavi023" },
    { icon: Twitter, label: "X", value: "@pallavipp_023", href: "https://x.com/pallavipp_023" },
    { icon: FileText, label: "Résumé", value: "Download PDF", href: "/Pallavi_Pandey_Resume.pdf" },
];

const ease = [0.16, 1, 0.3, 1] as const;
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } };
const item: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } } };

// Live local time in Bengaluru, shown only after mount so server and client markup match
const useIndiaTime = () => {
    const [time, setTime] = useState<string | null>(null);
    useEffect(() => {
        const fmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' });
        const tick = () => setTime(fmt.format(new Date()));
        const first = setTimeout(tick, 0);
        const id = setInterval(tick, 30_000);
        return () => {
            clearTimeout(first);
            clearInterval(id);
        };
    }, []);
    return time;
};

const Contact = () => {
    const [copied, setCopied] = useState(false);
    const time = useIndiaTime();

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            window.location.href = `mailto:${EMAIL}`;
        }
    };

    return (
        <section id="contact" className="pt-12 pb-24 md:pb-32 px-6 max-w-6xl mx-auto">
            <SectionHeading index="06" label="Contact" title="Let's work together" />

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease }}
                className="spotlight glass rounded-[2rem] border border-white/10 p-8 md:p-12 grid lg:grid-cols-[1.1fr_1fr] gap-12"
            >
                {/* Left: pitch, email, availability */}
                <div className="flex flex-col">
                    <p className="text-xl md:text-2xl text-white leading-snug max-w-md">
                        Have a role, a project or a workshop in mind? I&apos;d like to hear about it.
                    </p>
                    <p className="mt-4 text-text-muted max-w-md">
                        Email is the fastest way to reach me. I usually reply within a day.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                        <a
                            href={`mailto:${EMAIL}`}
                            className="shine inline-flex items-center gap-3 bg-white text-black px-6 py-3.5 rounded-full font-bold hover:bg-neutral-200 transition-colors"
                        >
                            <Mail size={18} /> Send an email
                        </a>
                        <button
                            type="button"
                            onClick={copyEmail}
                            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-white/20 text-sm font-medium text-white hover:bg-white/10 hover:border-white/40 transition-colors"
                            aria-live="polite"
                        >
                            {copied ? <Check size={16} /> : <Copy size={16} />}
                            {copied ? 'Copied!' : EMAIL}
                        </button>
                    </div>

                    <div className="mt-auto pt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-muted">
                        <span className="inline-flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-accent-teal opacity-60" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-teal" />
                            </span>
                            Available now
                        </span>
                        <span className="inline-flex items-center gap-2"><MapPin size={14} /> Bengaluru, India</span>
                        <span className="inline-flex items-center gap-2 font-mono">
                            <Clock3 size={14} /> {time ?? '--:--'} IST
                        </span>
                    </div>
                </div>

                {/* Right: what I'm open to */}
                <motion.ul
                    variants={list}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: '-60px' }}
                    className="divide-y divide-white/10 border-y border-white/10 self-start"
                >
                    <li className="py-3 font-mono text-xs uppercase tracking-[0.2em] text-text-muted">Open to</li>
                    {openTo.map((o, i) => (
                        <motion.li key={o.title} variants={item} className="group py-5 flex items-start gap-4">
                            <span className={`p-2.5 rounded-xl border ${accentAt(i).tile} ${accentAt(i).text} group-hover:scale-110 transition-transform`}>
                                <o.icon size={18} />
                            </span>
                            <span>
                                <span className="block font-bold text-white">{o.title}</span>
                                <span className="block text-sm text-text-muted mt-0.5">{o.text}</span>
                            </span>
                        </motion.li>
                    ))}
                </motion.ul>
            </motion.div>

            {/* Profiles */}
            <motion.div
                variants={list}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: '-40px' }}
                className="mt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
            >
                {links.map((link, i) => (
                    <motion.a
                        key={link.label}
                        variants={item}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={accentStyle(i)}
                        className="glow-card spotlight group p-4 rounded-2xl glass border border-white/10 hover:border-white/25 hover:-translate-y-1 transition-all duration-300"
                    >
                        <div className={`flex items-center justify-between mb-3 text-text-muted ${accentAt(i).hoverText} transition-colors`}>
                            <link.icon size={18} />
                            <ArrowUpRight size={14} className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                        </div>
                        <p className="text-sm font-bold text-white">{link.label}</p>
                        <p className="text-xs text-text-muted truncate">{link.value}</p>
                    </motion.a>
                ))}
            </motion.div>
        </section>
    );
};

export default Contact;
