import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { Award, BookOpen, Hexagon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const qualifications = [
    {
        id: 1,
        title: "B.Sc. in Computer Science",
        institution: "Stanford University",
        year: "2018 - 2022",
        description: "Specialized in Human-Computer Interaction and Computer Graphics. Graduated with Honors.",
        icon: <BookOpen className="w-6 h-6" />
    },
    {
        id: 2,
        title: "Advanced Web Animations",
        institution: "Awwwards Academy",
        year: "2023",
        description: "Masterclass on WebGL, Three.js, and advanced GSAP techniques for crafting premium web experiences.",
        icon: <Hexagon className="w-6 h-6" />
    },
    {
        id: 3,
        title: "Certified Cloud Practitioner",
        institution: "AWS",
        year: "2023",
        description: "Validated overall understanding of the AWS Cloud platform, covering foundational cloud concepts and security.",
        icon: <Award className="w-6 h-6" />
    }
];

export default function Qualifications() {
    const sectionRef = useRef<HTMLElement>(null);
    const cardsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".qual-header",
                { opacity: 0, y: 40 },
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

            if (cardsRef.current) {
                gsap.fromTo(
                    cardsRef.current.children,
                    { opacity: 0, y: 50, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: cardsRef.current,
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
            <div className="flex flex-col md:flex-row gap-16">
                {/* Left: Education/Experience */}
                <div className="w-full md:w-1/2">
                    <div className="mb-12 qual-header">
                        <p className="text-[var(--gold)] uppercase tracking-[0.3em] text-xs mb-4 font-bold">LIFELONG LEARNING</p>
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Academic<br /><span className="gradient-text">FOUNDATION</span></h2>
                    </div>

                    <div ref={cardsRef} className="space-y-6">
                        {qualifications.map((item) => (
                            <div key={item.id} className="glass-card p-8 group hover:!border-[var(--gold)]">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-bold uppercase tracking-tight text-white">{item.title}</h3>
                                        <p className="text-[var(--gold)] text-sm font-semibold tracking-wider mt-1">{item.institution}</p>
                                    </div>
                                    <span className="text-white/30 text-xs font-bold tracking-widest">{item.year}</span>
                                </div>
                                <p className="text-white/50 text-sm leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Expertise Bars */}
                <div className="w-full md:w-1/2">
                    <div className="mb-12 qual-header">
                        <p className="text-[var(--gold)] uppercase tracking-[0.3em] text-xs mb-4 font-bold">CORE COMPETENCIES</p>
                        <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter">Expertise<br /><span className="gradient-text">PORTFOLIO</span></h2>
                    </div>

                    <div className="space-y-10">
                        {[
                            { name: "STRATEGIC ADVISORY", level: "95%" },
                            { name: "ECOSYSTEM GROWTH", level: "90%" },
                            { name: "BLOCKCHAIN PROTOCOLS", level: "85%" },
                            { name: "MARKET MAKERS RELATIONS", level: "92%" },
                            { name: "TOKENOMICS DESIGN", level: "88%" }
                        ].map((skill, i) => (
                            <div key={i} className="group">
                                <div className="flex justify-between items-end mb-3">
                                    <span className="text-sm font-black tracking-widest text-white/80 group-hover:text-[var(--gold)] transition-colors">{skill.name}</span>
                                    <span className="text-xs font-bold text-[var(--gold)]">{skill.level}</span>
                                </div>
                                <div className="h-[2px] w-full bg-white/10 overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-[var(--gold)] to-white transition-all duration-1000 ease-out"
                                        style={{ width: skill.level }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
