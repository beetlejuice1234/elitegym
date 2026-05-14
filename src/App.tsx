import { useState, useCallback } from 'react';
import { SplashScreen } from '@/components/elitegym/SplashScreen';
import { CustomCursor } from '@/components/elitegym/CustomCursor';
import { Navbar } from '@/components/elitegym/Navbar';
import { Hero } from '@/components/elitegym/Hero';
import { Transformations } from '@/components/elitegym/Transformations';
import { Facility } from '@/components/elitegym/Facility';
import { MacroCalculator } from '@/components/elitegym/MacroCalculator';
import { CrowdMeter } from '@/components/elitegym/CrowdMeter';
import { Reviews } from '@/components/elitegym/Reviews';
import { CTA } from '@/components/elitegym/CTA';
import { Footer } from '@/components/elitegym/Footer';

function App() {
  const [splashComplete, setSplashComplete] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setSplashComplete(true);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Phase 1: Splash Screen */}
      {!splashComplete && <SplashScreen onComplete={handleSplashComplete} />}

      {/* Phase 3: Custom Cursor */}
      {splashComplete && <CustomCursor />}

      {/* Cinematic Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Main Content */}
      <Navbar />
      <main>
        <Hero />
        <Transformations />
        <Facility />
        <MacroCalculator />
        <CrowdMeter />
        <Reviews />
        <CTA />
      </main>
      <Footer />

      {/* Sticky Mobile CTA */}
      <a
        href="tel:0771983017"
        className="fixed bottom-0 left-0 w-full z-50 bg-[#DC2626] text-black text-center py-4 font-bold text-sm uppercase tracking-wider md:hidden mobile-cta-bar"
      >
        <span className="flex items-center justify-center gap-3">
          <span className="inline-flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full bg-black opacity-40 rounded-full" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-black" />
          </span>
          JOIN NOW — 077 198 3017
        </span>
      </a>

      {/* Spacer for mobile CTA to prevent content overlap */}
      <div className="h-14 md:hidden" aria-hidden="true" />
    </div>
  );
}

export default App;
