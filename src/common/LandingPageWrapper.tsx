
import { useCallback, useState } from "react";
import Landingpage from "./Landingpage";

const LandingPageWrapper = () => {
    const [showIntro, setShowIntro] = useState(true);

    const handleVideoEnd = useCallback(() => {
        setShowIntro(false);
    }, []);

    if (!showIntro) {
        return <Landingpage />;
    }

    return (
        <div className="fixed inset-0 z-[9999] overflow-hidden bg-black">
            <video
                autoPlay
                muted
                playsInline
                preload="auto"
                onEnded={handleVideoEnd}
                onError={handleVideoEnd}
                className="absolute inset-0 h-full w-full object-cover"
            >
                <source
                    src="/videos/dresto-loading.mp4"
                    type="video/mp4"
                />
            </video>

            <div className="absolute inset-0 bg-black/40" />

            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                <h1 className="text-5xl font-bold tracking-[0.3em] md:text-7xl">
                    DRESTO
                </h1>

                <p className="mt-4 text-xs tracking-[0.4em] text-white/70">
                    THE RESTAURANT OPERATING SYSTEM
                </p>

                <div className="absolute bottom-12 text-xs tracking-widest text-white/70">
                    LOADING EXPERIENCE...
                </div>

                <button
                    onClick={handleVideoEnd}
                    className="absolute right-6 top-6 rounded-full border border-white/30 px-4 py-2 text-xs text-white transition hover:bg-white hover:text-black"
                >
                    Skip intro
                </button>
            </div>
        </div>
    );
};

export default LandingPageWrapper;
