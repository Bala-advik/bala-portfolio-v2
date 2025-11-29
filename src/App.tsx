import React, { useEffect, useState } from "react";
import Lenis, { type LenisOptions } from "lenis";
import Navbar from "./components/Navbar.tsx";
import Hero from "./components/Hero.tsx";
import Skills from "./components/Skills.tsx";
import Experience from "./components/Experience.tsx";
import Contact from "./components/Contact.tsx";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const App: React.FC = () => {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureDirection: "vertical",
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    } as LenisOptions);

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className="min-h-screen font-sans selection:bg-indigo-500/30 transition-colors duration-300">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Skills />
        <Experience />
        {/* <Work /> */}
        <Contact />
      </main>

      <div
        className="fixed inset-0 pointer-events-none opacity-[0.04] z-100 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
};

export default App;
