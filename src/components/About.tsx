"use client";

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const facts = [
    { label: "Currently", value: "Full Stack Engineer, Dom Ventas" },
    { label: "Education", value: "B.S. Data Science & Applications, IIT Madras" },
    { label: "Based in", value: "Bengaluru, India" },
    { label: "Focus", value: "Generative AI, RAG, agentic workflows, backend systems" },
    { label: "Also into", value: "Blockchain & Web3, open source, hackathons" },
];

const About = () => {
    return (
        <section id="about" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <SectionHeading index="01" label="About" title="About me" />

                <div className="grid lg:grid-cols-[1.5fr_1fr] gap-12 lg:gap-20">
                    <div className="space-y-6 text-lg text-text-muted leading-relaxed">
                        <p className="text-xl md:text-2xl text-white leading-snug">
                            I build intelligent systems that pair solid backend engineering with modern AI.
                        </p>
                        <p>
                            I&apos;m a <span className="text-white">Full Stack Engineer</span> at <span className="text-white">Dom Ventas</span> and a <span className="text-white">Data Science</span> graduate of <span className="text-white">IIT Madras</span>. My main focus is <span className="text-white">Generative AI</span>: pipelines built on LLMs, RAG and agentic workflows, and bringing features like TTS, STT and translation into real, scalable products.
                        </p>
                        <p>
                            I&apos;m also interested in <span className="text-white">Blockchain &amp; Web3</span>, from smart contracts on Ethereum and Solana to DeFi protocols and where AI meets decentralized systems.
                        </p>
                        <p>
                            Outside work I teach and run workshops, and I take part in hackathons like the <span className="text-white">Kharagpur Data Science Hackathon 2024</span>.
                        </p>
                    </div>

                    <motion.dl
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, margin: '-60px' }}
                        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } } }}
                        className="divide-y divide-white/10 border-y border-white/10 self-start"
                    >
                        {facts.map((fact) => (
                            <motion.div
                                key={fact.label}
                                variants={{ hidden: { opacity: 0, x: 16 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}
                                className="group py-4 grid grid-cols-[7rem_1fr] gap-4"
                            >
                                <dt className="font-mono text-xs uppercase tracking-wider text-text-muted pt-0.5">{fact.label}</dt>
                                <dd className="text-sm text-white group-hover:translate-x-1 transition-transform">{fact.value}</dd>
                            </motion.div>
                        ))}
                    </motion.dl>
                </div>
            </motion.div>
        </section>
    );
};

export default About;
