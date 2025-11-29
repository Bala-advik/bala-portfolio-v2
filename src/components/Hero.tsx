import React, { useRef, useEffect } from "react";
import { ArrowDown, Download } from "lucide-react";
import gsap from "gsap";
import { HERO_CONTENT } from "../../constants";

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      const tl = gsap.timeline();

      tl.fromTo(
        ".hero-text-line",
        { y: 100, opacity: 0, rotateX: -20 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.1,
          ease: "power3.out",
        }
      )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          ".hero-btn",
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1 },
          "-=0.4"
        );

      mm.add("(min-width: 768px)", () => {
        gsap.fromTo(
          ".hero-image",
          { x: 50, opacity: 0, scale: 0.9 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 1.5,
            ease: "power3.out",
            delay: 0.5,
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center relative pt-24 pb-12 px-6 md:px-12 max-w-7xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center z-10">
        <div className="max-w-2xl order-2 md:order-1">
          <h2 className="hero-text-line text-indigo-600 dark:text-indigo-400 font-medium text-xl md:text-2xl mb-6 tracking-wide">
            {HERO_CONTENT.greeting}
          </h2>
          <h1
            ref={textRef}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-8 text-gray-900 dark:text-custom-light transition-colors duration-300"
          >
            <span className="hero-text-line block">
              {HERO_CONTENT.headline.split(" innovative")[0]}
            </span>
            <span className="hero-text-line block text-gray-500 dark:text-gray-400">
              innovative & user-centric
            </span>
            <span className="hero-text-line block">web applications.</span>
          </h1>
          <p className="hero-sub text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-xl mb-10 leading-relaxed transition-colors duration-300">
            {HERO_CONTENT.subheadline}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="/Resume.pdf"
              download="Balamurugan Resume 2025"
              target="_blank"
              className="hero-btn group flex items-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 shadow-lg shadow-indigo-500/30"
            >
              <Download className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              Download Resume
            </a>
            <button
              onClick={() =>
                document
                  .getElementById("work")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="hero-btn flex items-center gap-3 bg-transparent border border-gray-300 dark:border-gray-700 hover:border-gray-500 dark:hover:border-gray-500 text-gray-700 dark:text-gray-300 px-8 py-4 rounded-full font-medium transition-colors"
            >
              View Work
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="hero-image relative order-1 md:order-2 flex justify-center md:justify-end">
          <div className="hero-image-inner relative w-full max-w-[400px] aspect-square">
            <div className="absolute inset-0 bg-indigo-500/20 dark:bg-indigo-500/30 rounded-full blur-3xl transform scale-90 translate-y-4" />

            <img
              src="/myself.png"
              alt="Developer Avatar"
              className="relative w-full h-full object-contain drop-shadow-2xl z-10 hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-900/20 rounded-full blur-3xl -z-10 pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-blue-500/10 dark:bg-blue-900/10 rounded-full blur-3xl -z-10 pointer-events-none" />
    </section>
  );
};

export default Hero;