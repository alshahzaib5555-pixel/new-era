import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        id: 1,
        quote: "An absolute wizard when it comes to web animations and motion design. Delivered our project ahead of schedule with flawless execution.",
        author: "Sarah Jenkins",
        role: "Design Director, CreativeCo"
    },
    {
        id: 2,
        quote: "The level of detail and polish applied to our product was unprecedented. Highly recommended for premium web experiences.",
        author: "Michael Chang",
        role: "Founder, NexusTech"
    },
    {
        id: 3,
        quote: "Brought our static designs to life in a way we couldn't have imagined. The codebase is incredibly clean and maintainable.",
        author: "Elena Rodriguez",
        role: "CTO, Finova"
    }
];

export default function Testimonials() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".test-header",
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );

            if (containerRef.current) {
                gsap.fromTo(
                    containerRef.current.children,
                    { opacity: 0, scale: 0.9 },
                    {
                        opacity: 1,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: "top 75%",
                        }
                    }
                );
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30">
            <div className="flex flex-col items-center text-center mb-16 md:mb-24 test-header">
                <p className="text-[var(--gold)] uppercase tracking-[0.3em] text-xs mb-4 font-bold">EXECUTIVE ENDORSEMENTS</p>
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase">Global<br /><span className="gradient-text">RELATIONS</span></h2>
            </div>

            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {testimonials.map((test) => (
                    <div key={test.id} className="glass-card p-10 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-30 transition-opacity">
                            <span className="text-8xl font-black text-[var(--gold)]">"</span>
                        </div>
                        <p className="text-xl font-medium text-white/80 leading-relaxed mb-10 relative z-10 italic">
                            "{test.quote}"
                        </p>
                        <div className="relative z-10 border-t border-white/10 pt-6">
                            <p className="font-black text-white text-lg uppercase tracking-tighter">{test.author}</p>
                            <p className="text-[var(--gold)] text-xs font-bold tracking-widest mt-1 uppercase">{test.role}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
