import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * HeroOpening Component
 * A high-end responsive opening animation using GSAP.
 * Ties progress to scrolling with multi-layered depth scaling.
 */
const HeroOpening = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const carRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 1, // Smoothly tied to scroll
                    invalidateOnRefresh: true,
                }
            });

            // Initial Load-in: Text should NOT be visible immediately to avoid overlap
            gsap.fromTo(textRef.current,
                { opacity: 0, scale: 2 },
                { opacity: 1, scale: 1.5, duration: 2, ease: "power4.out", delay: 1 }
            );

            // 1. Multi-Layer Depth Scaling (Cinematic Refresh)
            // Background Layer: Deep zoom (1.5x -> 1x)
            tl.fromTo(bgRef.current,
                { scale: 1.5 },
                { scale: 1, ease: "none" },
                0
            );

            // Car Layer: Parallax scale to match the anti-gravity feel
            tl.fromTo(carRef.current,
                { scale: 1.3, y: 30 },
                { scale: 1, y: 0, ease: "none" },
                0
            );

            // 2. Accurate Text Element Logic
            // Start: Scale 1.5, Y: -40px, Opacity 1 (SHAHZEB MANZOOR)
            tl.fromTo(textRef.current,
                { scale: 1.5, y: -40, opacity: 1 },
                {
                    scale: 1,
                    y: 40, // Move seamlessly with layers
                    opacity: 0,
                    ease: "power2.inOut"
                },
                0
            );

            // Sync the text opacity to finish significantly earlier
            gsap.to(textRef.current, {
                opacity: 0,
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top top",
                    end: "top -50%", // Fade out in the first 50vh of scroll
                    scrub: true
                }
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative h-[250vh] bg-black z-50 overflow-visible"
        >
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* LAYER 1: Background Image */}
                <div
                    ref={bgRef}
                    className="absolute inset-0 z-0 origin-center will-change-transform"
                >
                    <img
                        src="/local/af.jpeg"
                        alt="Environment"
                        className="w-full h-full object-cover brightness-[0.5]"
                    />
                </div>

                {/* LAYER 2: Car/Subject Image */}
                <div
                    ref={carRef}
                    className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none origin-center will-change-transform"
                >
                    <div className="w-[85%] md:w-[70%] lg:w-[60%] max-w-7xl">
                        <img
                            src="/local/af2.jpeg"
                            alt="Car Layer"
                            className="w-full h-full object-contain drop-shadow-[0_20px_80px_rgba(212,175,55,0.2)]"
                        />
                    </div>
                </div>

                {/* LAYER 3: Text Element (Foreground) */}
                <div
                    ref={textRef}
                    className="absolute z-30 text-center select-none pointer-events-none opacity-0"
                >
                    <h1 className="text-[12vw] md:text-[10vw] font-black italic tracking-tighter text-white uppercase m-0 leading-[0.85] mix-blend-screen px-4">
                        SHAHZEB <br />
                        <span className="text-[var(--gold)] drop-shadow-[0_0_40px_rgba(212,175,55,0.5)]">MANZOOR</span>
                    </h1>
                    <p className="mt-8 text-white/50 uppercase tracking-[0.8em] text-[0.6rem] md:text-sm font-light">
                        Cinematic Experience
                    </p>
                </div>

                {/* Overlays for Depth */}
                <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black via-black/50 to-transparent z-40 pointer-events-none"></div>
            </div>
        </section>
    );
};

export default HeroOpening;
