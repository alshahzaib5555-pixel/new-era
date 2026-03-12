import { useState, useEffect } from 'react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled
        ? 'py-4 bg-black/50 backdrop-blur-xl border-b border-white/10'
        : 'py-8 bg-transparent'
      }`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="text-2xl font-bold tracking-tighter uppercase">
          <span className="text-white">SHAHZEB</span>
          <span className="text-[var(--gold)]">.</span>
        </div>

        <nav className="hidden md:flex items-center gap-12">
          {['Portfolio', 'Expertise', 'Experiences', 'Connect'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium tracking-widest uppercase text-white/70 hover:text-[var(--gold)] transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <button className="primary-btn !py-2 !px-6 text-sm">
          HIRE ME
        </button>
      </div>
    </header>
  );
}
