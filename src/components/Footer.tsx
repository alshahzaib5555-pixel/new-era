import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
    const footerRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(textRef.current,
                { opacity: 0, y: 100 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power4.out",
                    scrollTrigger: {
                        trigger: footerRef.current,
                        start: "top 80%",
                    }
                }
            );
        });

        return () => ctx.revert();
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <footer ref={footerRef} className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30 overflow-hidden border-t border-white/5">
            <div className="flex flex-col items-center justify-center text-center mb-20 md:mb-32">
                <p className="text-[var(--gold)] tracking-[0.4em] uppercase text-xs font-bold mb-8">INITIATE PARTNERSHIP</p>
                <h2 ref={textRef} className="text-6xl md:text-[12rem] font-black tracking-tighter leading-[0.85] uppercase transition-all">
                    LEAVE<br /><span className="gradient-text">A MARK</span>
                </h2>
                <a href="mailto:hello@shahzeb.com" className="mt-16 text-2xl md:text-5xl font-light tracking-widest text-white/50 hover:text-[var(--gold)] transition-colors border-b border-white/10 pb-4">
                    HELLO@SHAHZEB.COM
                </a>
            </div>

            <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5">
                <div className="flex gap-12 mb-8 md:mb-0">
                    {['Twitter', 'LinkedIn', 'Instagram', 'GitHub'].map(link => (
                        <a key={link} href="#" className="text-white/40 hover:text-[var(--gold)] transition-colors text-xs font-bold uppercase tracking-[0.2em]">{link}</a>
                    ))}
                </div>

                <div className="flex items-center gap-12">
                    <p className="text-white/20 text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} SHAHZEB MANZOOR</p>
                    <button onClick={scrollToTop} className="text-[var(--gold)] hover:text-white transition-colors text-xs font-bold uppercase tracking-widest hidden md:block">
                        ASCEND ↑
                    </button>
                </div>
            </div>
        </footer>
    );
}
