"use client";

import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { ArrowUpRight, Github, ExternalLink, Box, Sparkles, MapPin, Brain, Video, FileText, Layers, TrendingUp, Mic } from 'lucide-react';

const Projects = () => {
    const projects = [
        {
            title: "AI Financial Modeling & Decision Intelligence",
            description: "End-to-end financial modeling system with XGBoost + RandomForest revenue forecasting, what-if scenario simulation, and AI-generated business insights via a 5-provider fallback chain. Features an interactive Streamlit dashboard with Plotly visualisations.",
            tech: ["Python", "XGBoost", "Random Forest", "Streamlit", "Plotly", "Gemini", "Claude", "Pandas"],
            icon: TrendingUp,
            sourceLink: "https://github.com/Pallavi-Pandey/ai-financial-modeling",
            demoLink: "https://ai-financial-modeling.streamlit.app/"
        },
        {
            title: "AI Voice Assistant",
            description: "Real-time AI voice agent for an auto service call center. Handles VIN lookups, customer profile creation, and call routing entirely by voice using a fully free AI stack.",
            tech: ["Python", "LiveKit", "Groq Whisper", "Llama 3.3", "ElevenLabs", "SQLite"],
            icon: Mic,
            sourceLink: "https://github.com/Pallavi-Pandey/ai-voice-assistant"
        },
        {
            title: "AI Healthcare System",
            description: "Advanced clinical documentation pipeline merging Speech-to-Text and Generative AI. Features real-time transcription and automated medical reporting using specialized LLM prompting.",
            tech: ["Python", "LLMs", "RAG", "Speech-to-Text", "NLP", "FastAPI"],
            icon: Brain,
            sourceLink: "https://github.com/Pallavi-Pandey/ai-healthcare"
        },
        {
            title: "AI Video Dubbing Pipeline",
            description: "End-to-end intelligent video translation system. Orchestrates MarianMT for translation, OpenAI Whisper for ASR, and Wav2Lip GAN for precise lip-syncing.",
            tech: ["Wav2Lip GAN", "OpenAI Whisper", "MarianMT", "Docker", "Kubernetes"],
            icon: Video,
            sourceLink: "https://github.com/Pallavi-Pandey/ai-video-dubbing"
        },
        {
            title: "Taxi Fare Predictor",
            description: "Predictive ML solution for high-precision fare estimation. Leverages advanced feature engineering and a robust ensemble of XGBoost and Random Forest regressors.",
            tech: ["Python", "XGBoost", "Random Forest", "Scikit-Learn", "Pandas", "Feature Engineering"],
            icon: MapPin,
            sourceLink: "https://github.com/Pallavi-Pandey/taxi-fare-predictor",
            demoLink: "https://www.kaggle.com/competitions/taxi-fare-guru-total-amount-prediction-challenge"
        },
        {
            title: "IITM BS Portal Gen AI",
            description: "Full-stack educational platform integrated with Google Gemini. Features AI-driven lecture summarization and automated academic question generation.",
            tech: ["Flask", "Google Gemini API", "SQLite", "Python", "Summarization", "Gen-AI"],
            icon: Sparkles,
            sourceLink: "https://github.com/Pallavi-Pandey/iitm-bs-portal-gen-ai"
        },
        {
            title: "My Technical Blog",
            description: "High-performance technical knowledge base optimized for developer experience. Features glassmorphic UI, markdown integration, and automated CI/CD deployment.",
            tech: ["Next.js", "TypeScript", "MDX", "Tailwind CSS", "CI/CD"],
            icon: FileText,
            sourceLink: "https://github.com/Pallavi-Pandey/my-temp-blog",
            demoLink: "https://my-temp-blog.vercel.app/"
        },
        {
            title: "Unique Mart E-Commerce",
            description: "Intelligent grocery management system with integrated sales forecasting and data visualization modules for inventory optimization.",
            tech: ["Flask", "SQLite", "Matplotlib", "Data Visualization", "Python"],
            icon: Box,
            sourceLink: "https://github.com/Pallavi-Pandey/unique-mart-ecommerce"
        },
        {
            title: "DeFi Lending Protocol",
            description: "Decentralized lending and borrowing protocol built on Ethereum. Features collateralized loans, dynamic interest rates, and on-chain liquidation logic via Solidity smart contracts.",
            tech: ["Solidity", "Ethereum", "Hardhat", "Web3.js", "React", "IPFS"],
            icon: Layers,
            sourceLink: "https://github.com/Pallavi-Pandey/defi-lending-protocol"
        }
    ];

    return (
        <section id="projects" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <SectionHeading
                    index="04"
                    label="Projects"
                    title="Selected work"
                    description="Backend engineering and data-driven intelligence, from voice agents to DeFi."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {projects.map((project, index) => {
                        const primary = project.demoLink ?? project.sourceLink;
                        return (
                            <motion.article
                                key={index}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
                                className="spotlight group relative glass rounded-2xl border border-white/10 hover:border-white/25 hover:-translate-y-1 transition-all duration-300 p-7 flex flex-col"
                            >
                                <div className="flex items-start justify-between mb-8">
                                    <div className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] text-white">
                                        <project.icon size={20} />
                                    </div>
                                    <span className="font-mono text-xs text-text-muted">{String(index + 1).padStart(2, '0')}</span>
                                </div>

                                <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                                    <a href={primary} target="_blank" rel="noopener noreferrer" className="after:absolute after:inset-0 after:rounded-2xl focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-white/60">
                                        {project.title}
                                    </a>
                                </h3>
                                <p className="text-text-muted text-sm leading-relaxed mt-3 mb-6 flex-grow">{project.description}</p>

                                <p className="font-mono text-xs text-text-muted leading-relaxed mb-6">
                                    {project.tech.join(' · ')}
                                </p>

                                <div className="relative z-10 flex items-center gap-5 pt-5 border-t border-white/10 text-sm">
                                    {project.sourceLink && (
                                        <a href={project.sourceLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-medium text-text-muted hover:text-white transition-colors">
                                            <Github size={15} /> Source
                                        </a>
                                    )}
                                    {project.demoLink && (
                                        <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 font-medium text-text-muted hover:text-white transition-colors">
                                            <ExternalLink size={15} /> Live
                                        </a>
                                    )}
                                    <ArrowUpRight size={18} className="ml-auto text-text-muted group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </motion.div>
        </section>
    );
};

export default Projects;
