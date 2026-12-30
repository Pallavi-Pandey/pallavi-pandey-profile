import { accentAt } from './accents';

const tools = [
    "Python", "FastAPI", "LLMs", "RAG", "LangChain", "PyTorch", "Hugging Face", "Next.js",
    "TypeScript", "PostgreSQL", "Docker", "Kubernetes", "LiveKit", "Solidity", "Redis", "AWS",
];

// Endless strip of tools between the hero and About. The list is rendered twice so the loop is seamless.
const Marquee = () => (
    <div className="marquee mask-fade-x overflow-hidden border-y border-white/10 py-6">
        <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
                <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                    {tools.map((tool, i) => (
                        <li key={tool} className="flex items-center gap-10 pr-10 text-lg md:text-xl font-medium text-text-muted hover:text-white transition-colors whitespace-nowrap">
                            {tool}
                            <span className={`h-1.5 w-1.5 rounded-full ${accentAt(i).text} bg-current`} />
                        </li>
                    ))}
                </ul>
            ))}
        </div>
    </div>
);

export default Marquee;
