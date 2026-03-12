import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: 1,
        role: "Senior Frontend Engineer",
        company: "Vercel",
        period: "2023 - Present",
        description: "Leading the development of high-performance web interfaces and contributing to open-source tools. Focused on React Server Components, Next.js, and global edge infrastructure.",
    },
    {
        id: 2,
        role: "Creative Developer",
        company: "Studio Freight",
        period: "2021 - 2023",
        description: "Built award-winning digital experiences for global brands. Specialized in WebGL, GSAP animations, and custom scroll interactions.",
    },
    {
        id: 3,
        role: "UI Engineer",
        company: "Stripe",
        period: "2019 - 2021",
        description: "Developed accessible and beautiful components for the core Stripe Dashboard. Improved performance and collaborated closely with product design.",
    }
];

export default function Experiences() {
    const sectionRef = useRef<HTMLElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".exp-header",
                { opacity: 0, x: -50 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 80%",
                    }
                }
            );

            if (listRef.current) {
                const items = listRef.current.children;
                gsap.fromTo(items,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.2,
                        scrollTrigger: {
                            trigger: listRef.current,
                            start: "top 75%",
                        }
                    }
                );
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30 border-t border-white/5">
            <div className="flex flex-col lg:flex-row gap-16 md:gap-24">
                <div className="w-full lg:w-1/3 exp-header">
                    <p className="text-[var(--gold)] uppercase tracking-[0.3em] text-xs mb-4 font-bold">PROFESSIONAL JOURNEY</p>
                    <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">Career<br /><span className="gradient-text">TRAJECTORY</span></h2>
                    <p className="text-white/40 leading-relaxed text-lg max-w-sm">
                        Strategic roles at industry-leading firms, driving innovation in blockchain and high-performance engineering.
                    </p>
                </div>

                <div ref={listRef} className="w-full lg:w-2/3 flex flex-col pt-8 space-y-4">
                    {experiences.map((exp) => (
                        <div key={exp.id} className="glass-card p-8 group hover:!border-[var(--gold)]">
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                                <div>
                                    <h3 className="text-3xl font-black tracking-tight text-white uppercase">{exp.role}</h3>
                                    <p className="text-[var(--gold)] font-bold tracking-widest text-sm mt-1 uppercase">{exp.company}</p>
                                </div>
                                <span className="text-white/30 font-bold tracking-[0.2em] text-xs mt-4 md:mt-0 uppercase">{exp.period}</span>
                            </div>
                            <p className="text-white/50 leading-relaxed max-w-2xl">
                                {exp.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
