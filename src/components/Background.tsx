const Background = () => {
    return (
        <div className="fixed inset-0 -z-10 grid-bg grain overflow-hidden" aria-hidden="true">
            {/* Slow-drifting colored light pools (aurora) under a vignette */}
            <div className="absolute top-[-15%] left-[-10%] w-[50%] h-[50%] bg-accent-indigo/[0.14] blur-[130px] rounded-full animate-drift" />
            <div className="absolute top-[30%] right-[-10%] w-[40%] h-[45%] bg-accent-teal/[0.09] blur-[130px] rounded-full animate-drift-slow" />
            <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] bg-accent-rose/[0.08] blur-[140px] rounded-full animate-drift" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.55)_100%)]" />
        </div>
    );
};

export default Background;
