"use client";

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';

const Experience = () => {
    const experiences = [
        {
            company: "Dom Ventas, Bengaluru",
            role: "Full Stack Engineer",
            period: "Jan 2026 - Current",
            description: [
                "Managing and automating core application workflows supporting operations, retail, marketing, and sales.",
                "Architecting an accreditation application with a RAG-based AI chatbot for intelligent document retrieval and user assistance.",
                "Maintaining a custom dashboard for unified business insights via ETL processes across multiple databases."
            ],
            tech: ["React", "FastAPI", "RAG", "ETL", "PostgreSQL", "Next.js"]
        },
        {
            company: "Articence Inc, CA",
            role: "Software Developer Engineer",
            period: "Jan 2025 - Dec 2025",
            description: [
                "Integrated advanced Gen-AI capabilities (LLMs, RAG, TTS, STT) to build intelligent automation and real-time conversational systems across voice and chat channels.",
                "Architected and migrated backend systems to FastAPI to support low-latency, high-throughput AI inference pipelines at scale.",
                "Implemented real-time communication using WebSockets and Webhooks to enable live streaming interactions and event-driven workflows.",
                "Contributed to scalable contact-center and automation infrastructure, improving system reliability, performance, and user experience."
            ],
            tech: ["LLMs", "RAG", "TTS", "STT", "FastAPI", "Python", "Gen-AI", "WebSockets", "Webhooks"]
        },
        {
            company: "Magizh Technologies, Coimbatore",
            role: "Python & AI Developer",
            period: "Jan 2024 - Dec 2024",
            description: [
                "Designed and built an AI-powered chatbot that delivers personalized educational recommendations based on student profiles and learning goals.",
                "Integrated AI to automatically generate and format quiz questions from book excerpts, content, or paragraphs, simplifying question creation and upload.",
                "Developed a quiz application enabling students to add their own questions and revise them later through interactive quiz and fill-in-the-blanks formats for rapid practice.",
                "Engineered scalable backend services using Flask and PostgreSQL to efficiently process and manage student data."
            ],
            tech: ["Python", "LLMs", "NLP", "Chatbots", "Flask", "PostgreSQL", "Microservices"]
        },
        {
            company: "VaayuSastra, Chennai",
            role: "Junior Developer",
            period: "Aug 2022 - Oct 2023",
            description: [
                "Built a learning platform where kids can learn, access, and take tests related to aerospace content.",
                "Designed interactive assessment modules to track and evaluate student progress effectively.",
                "Integrated educational resources with a focus on aerospace engineering concepts for high engagement."
            ],
            tech: ["Flutter", "Dart", "Firebase", "State Management"]
        },
        {
            company: "IIT Madras, Chennai",
            role: "Web Developer",
            period: "Jan 2023 - Sept 2023",
            description: [
                "Developed the official website for 'Paradox', the flagship technical and cultural fest of the IITM BS degree.",
                "Designed and launched the project showcase website for academic and research initiatives.",
                "Managed and coordinated Student Affairs, bridging the gap between student requirements and administration."
            ],
            tech: ["Web Development", "Portal Management", "Student Affairs"]
        }
    ];

    return (
        <section id="experience" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <SectionHeading index="02" label="Experience" title="Where I've worked" />

                <ol className="relative">
                    {experiences.map((exp, index) => (
                        <motion.li
                            key={index}
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.08, duration: 0.5 }}
                            className="group relative grid md:grid-cols-[13rem_1fr] gap-4 md:gap-10 py-10 border-t border-white/10 last:border-b"
                        >
                            {/* Line that sweeps across the top border on hover */}
                            <span aria-hidden="true" className="absolute -top-px left-0 h-px w-full origin-left scale-x-0 bg-accent-gradient transition-transform duration-700 ease-out group-hover:scale-x-100" />
                            <div className="flex md:flex-col items-center md:items-start gap-3">
                                <span className="font-mono text-xs text-text-muted group-hover:text-white transition-colors">{exp.period.replace(' - ', ' — ')}</span>
                                {index === 0 && (
                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-accent-teal border border-accent-teal/30 bg-accent-teal/10 rounded-full px-2 py-0.5">
                                        <span className="h-1.5 w-1.5 rounded-full bg-accent-teal animate-pulse motion-reduce:animate-none" /> Current
                                    </span>
                                )}
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-white tracking-tight group-hover:translate-x-1 transition-transform duration-300">{exp.role}</h3>
                                <p className="text-text-muted text-sm mt-1">{exp.company}</p>

                                <ul className="mt-5 space-y-2.5">
                                    {exp.description.map((item, idx) => (
                                        <li key={idx} className="text-text-muted text-[15px] leading-relaxed flex gap-3">
                                            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-white/30 group-hover:bg-accent-teal transition-colors" />
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <div className="flex flex-wrap gap-2 mt-6">
                                    {exp.tech.map((t) => (
                                        <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-text-muted">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </motion.div>
        </section>
    );
};

export default Experience;
