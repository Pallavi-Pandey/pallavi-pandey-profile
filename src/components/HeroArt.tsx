// Decorative orbit system for the empty right side of the hero: rings turning at
// different speeds, each carrying a colored dot, around a soft glowing core.
const rings = [
    { size: 'w-[440px] h-[440px]', duration: '60s', dot: 'bg-accent-indigo shadow-[0_0_18px_#818cf8]', reverse: false },
    { size: 'w-[330px] h-[330px]', duration: '40s', dot: 'bg-accent-teal shadow-[0_0_18px_#2dd4bf]', reverse: true },
    { size: 'w-[220px] h-[220px]', duration: '26s', dot: 'bg-accent-amber shadow-[0_0_18px_#fbbf24]', reverse: false },
    { size: 'w-[120px] h-[120px]', duration: '16s', dot: 'bg-accent-rose shadow-[0_0_14px_#fb7185]', reverse: true },
];

const HeroArt = () => (
    <div aria-hidden="true" className="hidden lg:flex absolute right-[4%] top-[18%] w-[460px] h-[460px] items-center justify-center pointer-events-none animate-float">
        <div className="absolute w-40 h-40 rounded-full bg-accent-indigo/25 blur-3xl" />
        <div className="absolute w-24 h-24 rounded-full bg-accent-teal/20 blur-2xl translate-x-8 translate-y-6" />
        {rings.map((r) => (
            <div
                key={r.duration}
                className={`absolute ${r.size} rounded-full border border-white/[0.08] motion-safe:animate-spin`}
                style={{ animationDuration: r.duration, animationDirection: r.reverse ? 'reverse' : 'normal' }}
            >
                <span className={`absolute -top-1 left-1/2 -translate-x-1/2 h-2 w-2 rounded-full ${r.dot}`} />
            </div>
        ))}
        <div className="absolute h-3 w-3 rounded-full bg-white shadow-[0_0_30px_8px_rgba(255,255,255,0.35)]" />
    </div>
);

export default HeroArt;
