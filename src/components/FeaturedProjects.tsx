import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: "Ethereal Echoes",
        category: "Creative Direction - Web Design",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
        year: "2024",
    },
    {
        id: 2,
        title: "Neon Nexus",
        category: "UI/UX - 3D Development",
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
        year: "2023",
    },
    {
        id: 3,
        title: "Aura Architecture",
        category: "Brand Identity - Frontend",
        image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?q=80&w=2655&auto=format&fit=crop",
        year: "2023",
    }
];

export default function FeaturedProjects() {
    const sectionRef = useRef<HTMLElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const projectsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Header
            gsap.fromTo(headerRef.current,
                { opacity: 0, y: 50 },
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

            // Animate Project Cards
            if (projectsRef.current) {
                const cards = projectsRef.current.children;
                gsap.fromTo(cards,
                    { opacity: 0, y: 100 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1,
                        stagger: 0.2,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: projectsRef.current,
                            start: "top 85%",
                        }
                    }
                );
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-6 md:px-12 lg:px-24 bg-black text-white w-full relative z-30 overflow-hidden">
            <div ref={headerRef} className="flex flex-col md:flex-row justify-between items-end mb-16 md:mb-32">
                <div>
                    <p className="text-[var(--gold)] uppercase tracking-[0.3em] text-xs mb-4 font-bold">LATEST VENTURES</p>
                    <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-4 uppercase">
                        Featured<br /><span className="gradient-text">PORTFOLIO</span>
                    </h2>
                </div>
                <button className="outline-btn mt-8 md:mt-0 flex items-center gap-3">
                    ALL PROJECTS
                    <ArrowUpRight className="w-5 h-5" />
                </button>
            </div>

            <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project) => (
                    <div key={project.id} className="glass-card p-1 group">
                        <div className="relative overflow-hidden rounded-xl h-[400px]">
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                <p className="text-[var(--gold)] text-sm font-bold tracking-widest uppercase mb-2">{project.category}</p>
                                <h3 className="text-2xl font-bold text-white mb-4">{project.title}</h3>
                                <button className="primary-btn !py-2 !px-6 w-fit text-sm">VIEW DETAILS</button>
                            </div>
                        </div>
                        <div className="p-6 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[var(--gold)] transition-colors uppercase">{project.title}</h3>
                                <p className="text-white/40 text-xs tracking-widest uppercase mt-1">{project.year} • {project.category}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-[var(--gold)] group-hover:bg-[var(--gold)] group-hover:text-black transition-all">
                                <ArrowUpRight className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
