import { useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import HeroOpening from './components/HeroOpening';
import DemoOne from './components/demo';
import CustomCursor from './components/CustomCursor';
import FeaturedProjects from './components/FeaturedProjects';
import Qualifications from './components/Qualifications';
import Experiences from './components/Experiences';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import InfiniteTicker from './components/InfiniteTicker';

function App() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-black text-white selection:bg-[var(--gold)] selection:text-black">
      <Header />
      <CustomCursor />
      <HeroOpening />
      <HeroSection />
      <InfiniteTicker />
      <div className="reveal-on-scroll"><FeaturedProjects /></div>
      <div className="reveal-on-scroll"><DemoOne /></div>
      <div className="reveal-on-scroll"><Qualifications /></div>
      <div className="reveal-on-scroll"><Experiences /></div>
      <div className="reveal-on-scroll"><Testimonials /></div>
      <Footer />
    </div>
  );
}

export default App;
