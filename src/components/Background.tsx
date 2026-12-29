const Background = () => {
    return (
        <div className="fixed inset-0 -z-10 grid-bg grain overflow-hidden" aria-hidden="true">
            {/* Soft gray light pools and a vignette for a monochrome, low-key look */}
            <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-white/[0.06] blur-[120px] rounded-full animate-drift" />
            <div className="absolute bottom-[5%] right-[-5%] w-[35%] h-[35%] bg-white/[0.04] blur-[110px] rounded-full animate-drift-slow" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6)_100%)]" />
        </div>
    );
};

export default Background;
