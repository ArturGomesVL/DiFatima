import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { CursorNoise } from './components/common/CursorNoise';
import { FloatingNavbar } from './components/common/FloatingNavbar';
import { Footer } from './components/common/Footer';

import { Hero } from './components/sections/Hero';
import { Catalog } from './components/sections/Catalog';
import { Philosophy } from './components/sections/Philosophy';

gsap.registerPlugin(ScrollTrigger);

function App() {
  // Smooth scroll behavior setup (lightweight alternative to locomotive)
  useEffect(() => {
    // Just ensuring we refresh ScrollTrigger if the window resizes
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="bg-white min-h-screen relative selection:bg-black selection:text-white">
      <CursorNoise />
      <FloatingNavbar />

      <main>
        <Hero />
        <Catalog />
        <Philosophy />
      </main>

      <Footer />
    </div>
  );
}

export default App;
