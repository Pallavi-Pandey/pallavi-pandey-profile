"use client";

import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { accentAt, accentStyle } from './accents';
import { Presentation, GraduationCap, MapPin, Clock, Boxes, Sparkles, Brain, ShieldAlert, Network, Calculator, FileText } from 'lucide-react';

const Activities = () => {
    const activities = [
        {
            title: "Distributed Computing Faculty",
            organization: "JAIN (Deemed-to-be University)",
            location: "Jayanagar, Bengaluru",
            date: "September, 2026 – Ongoing",
            duration: "Ongoing Course",
            description: "Teaching an M.Tech CSE Distributed Computing course, covering Module 1 (hands-on labs in sockets, RPC/gRPC, concurrency, mutual exclusion, and deadlocks) and Module 2 (fault tolerance, consistency, CAP theorem, and the full security stack from authentication through auditing).",
            icon: Network,
            tech: ["Distributed Systems", "RPC/gRPC", "Concurrency", "Fault Tolerance", "Security"]
        },
        {
            title: "Workshop: AI × Cybersecurity",
            organization: "Jain University",
            location: "Global Campus, Kanakapura",
            date: "October 5, 2026",
            duration: "8-Hour Workshop",
            description: "Delivered an 8-hour industry-focused workshop (4 hours theory + 4 hours hands-on labs) on AI in Cybersecurity — phishing detection, prompt injection and AI-system security, anomaly-based threat detection, incident response, SOC alert triage, and career pathways into AI-security roles.",
            icon: ShieldAlert,
            tech: ["AI Security", "Threat Detection", "Prompt Injection", "Incident Response", "SOC"]
        },
        {
            title: "Placement Training",
            organization: "CMS Business School",
            location: "Gandhi Nagar, Bangalore",
            date: "September – October, 2026",
            duration: "4-Week Training",
            description: "Delivered a 4-week placement-training program for 2nd Year MBA students, covering Aptitude (arithmetic shortcuts, percentages, ratios, and calculation speed techniques) and Advanced Excel (structured tables, formulas, IF/AND/OR logic, VLOOKUP/XLOOKUP, INDEX-MATCH, SUMIFS/COUNTIFS, text & date functions, error handling, and PivotTables/PivotCharts).",
            icon: Calculator,
            tech: ["Aptitude", "Excel", "PivotTables", "VLOOKUP", "Data Cleaning"]
        },
        {
            title: "Semester 5 AI Faculty: Deep Learning & NLP",
            organization: "St. Claret College Autonomous",
            location: "Bangalore",
            date: "July – September, 2026",
            duration: "40-Hour Semester Program",
            description: "Taught the Semester 5 Artificial Intelligence course, covering Deep Learning foundations (neural networks, backpropagation, optimizers), Computer Vision (OpenCV, CNNs, object detection with RCNN/YOLO), and Forecasting & Advanced NLP (ARIMA, RNN/LSTM/GRU, Transformer architectures and attention), with hands-on notebooks, assignments, and a capstone mini project.",
            icon: Brain,
            tech: ["Deep Learning", "CNNs", "Computer Vision", "RNN/LSTM", "Transformers", "NLP"]
        },
        {
            title: "Data Analysis Training Program",
            organization: "Dr. Ambedkar Institute of Technology",
            location: "Bangalore",
            date: "May, 2026",
            duration: "6-Week Intensive Training",
            description: "Conducted a comprehensive 6-week training program on Data Analysis using SQL, Python, Pandas, NumPy, Power BI, and other modern data analysis tools, empowering students with practical industry-ready skills.",
            icon: GraduationCap,
            tech: ["SQL", "Python", "Pandas", "NumPy", "Power BI"]
        },
        {
            title: "Guest Lecture: AI & Data Science",
            organization: "VIT",
            location: "Vellore",
            date: "April, 2026",
            duration: "Single Session",
            description: "Delivered an insightful session on the evolving landscape of AI and Data Science, bridging academic theory with industry practices.",
            icon: Presentation,
            tech: ["AI", "Data Science", "Industry Trends"]
        },
        {
            title: "Workshop: Blockchain & Web3 Fundamentals",
            organization: "Magizh technologies",
            location: "Coimbatore",
            date: "2025",
            duration: "10-Day Bootcamp",
            description: "Conducted an intensive 10-day bootcamp on Blockchain fundamentals, covering smart contract development with Solidity, DeFi concepts, and hands-on projects deploying on Ethereum testnets using Hardhat and Web3.js.",
            icon: Boxes,
            tech: ["Solidity", "Ethereum", "Hardhat", "Web3.js", "DeFi", "IPFS"]
        },
        {
            title: "Training: Generative AI in Practice",
            organization: "Training Institution",
            location: "Bangalore, Whitefield (Offline)",
            date: "2025",
            duration: "3 Weeks",
            description: "Delivered a hands-on 3 weeks offline intensive training for B.Tech interns at Training Institution, Bangalore Whitefield, covering LLM fundamentals, RAG pipelines, prompt engineering, agentic workflows with LangChain, and real-world deployment of AI-powered applications.",
            icon: Sparkles,
            tech: ["LLMs", "RAG", "LangChain", "Prompt Engineering", "Agentic AI", "HuggingFace"]
        }
    ];

    return (
        <section id="activities" className="py-24 md:py-32 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
            >
                <SectionHeading
                    index="03"
                    label="Teaching"
                    title="Talks & workshops"
                    action={
                        <a
                            href="/Pallavi_Pandey_Trainer_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm font-bold text-white hover:bg-white/10 transition-colors"
                        >
                            <FileText size={16} /> Trainer Résumé
                        </a>
                    }
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {activities.map((activity, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: (index % 2) * 0.1, duration: 0.5 }}
                            style={accentStyle(index)}
                            className="glow-card spotlight group glass p-7 rounded-2xl border border-white/10 hover:border-white/25 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                            <div className="flex items-start justify-between gap-4 mb-5">
                                <div className={`p-2.5 rounded-xl border ${accentAt(index).tile} ${accentAt(index).text} group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300`}>
                                    <activity.icon size={20} />
                                </div>
                                <span className="font-mono text-[11px] text-text-muted text-right">{activity.date}</span>
                            </div>

                            <h3 className="text-xl font-bold text-white tracking-tight">{activity.title}</h3>
                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
                                <span className="inline-flex items-center gap-1.5"><MapPin size={12} />{activity.organization}, {activity.location}</span>
                                <span className="inline-flex items-center gap-1.5"><Clock size={12} />{activity.duration}</span>
                            </div>

                            <p className="text-text-muted text-sm leading-relaxed mt-4 mb-6">{activity.description}</p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {activity.tech.map((t) => (
                                    <span key={t} className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/10 text-text-muted">
                                        {t}
                                    </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </motion.div>
        </section>
    );
};

export default Activities;
