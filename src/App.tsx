import React, { useEffect } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VisualStrip } from './components/VisualStrip';
import { About } from './components/About';
import { FeaturedWork } from './components/FeaturedWork';
import { Services } from './components/Services';
import { Testimonials } from './components/Testimonials';
import { Playground } from './components/Playground';
import { Archive } from './components/Archive';
import { PhysicsSandbox } from './components/PhysicsSandbox';
import { Footer } from './components/Footer';
import { AwwwardsBadge } from './components/AwwwardsBadge';

export const App: React.FC = () => {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#0b0b0b] text-[#efefef] selection:bg-white selection:text-black">
      {/* Fixed badges & navigation */}
      <AwwwardsBadge />
      <Navbar />

      {/* Main page content sections */}
      <main className="relative z-10 flex flex-col w-full overflow-x-hidden">
        <Hero />
        <VisualStrip />
        <About />
        <FeaturedWork />
        <Services />
        <Testimonials />
        <Playground />
        <Archive />
        <PhysicsSandbox />
      </main>

      <Footer />
    </div>
  );
};

export default App;
