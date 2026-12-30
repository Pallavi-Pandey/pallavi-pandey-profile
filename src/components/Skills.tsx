"use client";

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { accentAt } from './accents';
import {
    Code2,
    Database,
    Globe,
    Cpu,
    Terminal,
    Container,
    Link2
} from 'lucide-react';

const Skills = () => {
    const categories = [
        {
            title: "AI & Data Science",
            icon: Cpu,
            skills: ["LLMs", "RAG", "Agentic Workflows", "Langchain", "Hugging Face", "PyTorch", "Prompt Engineering", "Fine-tuning", "Tool Calling", "MCP"]
        },
        {
            title: "Backend & Systems",
            icon: Code2,
            skills: ["FastAPI", "Flask", "Django", "Node.js", "GraphQL", "WebSockets", "Microservices", "Event-Driven", "RBAC", "Celery"]
        },
        {
            title: "Languages & Core",
            icon: Terminal,
            skills: ["Python", "JavaScript", "TypeScript", "SQL", "Java", "C", "HTML5", "CSS", "Bash/Shell"]
        },
        {
            title: "Databases & Search",
            icon: Database,
            skills: ["PostgreSQL", "MongoDB", "Chroma DB", "Pinecone", "ElasticSearch", "Redis", "TimescaleDB", "Neo4j"]
        },
        {
            title: "Cloud & DevOps",
            icon: Container,
            skills: ["Docker", "Kubernetes", "Azure", "GCP", "AWS (EC2, Lambda, RDS)", "CI/CD", "Helm", "Terraform"]
        },
        {
            title: "Automation & Monitoring",
            icon: Globe,
            skills: ["n8n", "Make.com", "Zapier", "Prometheus", "Grafana", "ELK Stack", "Postman", "Linux"]
        },
        {
            title: "Blockchain & Web3",
            icon: Link2,
            skills: ["Solidity", "Ethereum", "Solana", "Smart Contracts", "Hardhat", "Web3.js", "Ethers.js", "IPFS", "DeFi", "NFTs", "Anchor"]
        }
    ];

    return (
        <section id="skills" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <SectionHeading
                    index="05"
                    label="Skills"
                    title="Tools I use"
                    description="The languages, frameworks and platforms behind the work above."
                />

                <div className="border-t border-white/10">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05, duration: 0.4 }}
                            style={{ '--accent': accentAt(index).hex } as React.CSSProperties}
                            className="group/row grid md:grid-cols-[16rem_1fr] gap-4 md:gap-10 py-7 border-b border-white/10"
                        >
                            <div className="flex items-center gap-3 text-white">
                                <category.icon size={18} className={accentAt(index).text} />
                                <h3 className="font-bold">{category.title}</h3>
                            </div>

                            <motion.div
                                className="flex flex-wrap gap-2"
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, margin: '-40px' }}
                                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.03, delayChildren: 0.15 } } }}
                            >
                                {category.skills.map((skill) => (
                                    <motion.span
                                        variants={{ hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 20 } } }}
                                        whileHover={{ y: -2 }}
                                        key={skill}
                                        className="px-3 py-1.5 rounded-full border border-white/10 text-sm text-text-muted hover:text-white hover:border-[var(--accent)] hover:bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] transition-colors cursor-default"
                                    >
                                        {skill}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Skills;
