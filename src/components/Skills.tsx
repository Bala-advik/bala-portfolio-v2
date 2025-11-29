import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { SKILLS } from "../../constants";
import Section from "./Section";
import { Database, Layout, Terminal, Code2, Cpu } from "lucide-react";

const Skills: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  const innerSkills = SKILLS.slice(0, 5);
  const outerSkills = SKILLS.slice(5, 14);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (document.querySelector(".orbit-container")) {
        gsap.to(".inner-ring", {
          rotation: 360,
          duration: 40,
          repeat: -1,
          ease: "linear",
          overwrite: "auto",
        });
        gsap.to(".inner-item", {
          rotation: -360,
          duration: 40,
          repeat: -1,
          ease: "linear",
          overwrite: "auto",
        });

        gsap.to(".outer-ring", {
          rotation: -360,
          duration: 50,
          repeat: -1,
          ease: "linear",
          overwrite: "auto",
        });
        gsap.to(".outer-item", {
          rotation: 360,
          duration: 50,
          repeat: -1,
          ease: "linear",
          overwrite: "auto",
        });

        gsap.to(".core-glow", {
          scale: 1.2,
          opacity: 0.8,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const getIcon = (category: string) => {
    switch (category) {
      case "frontend":
        return <Layout size={16} />;
      case "backend":
        return <Database size={16} />;
      case "tools":
        return <Terminal size={16} />;
      default:
        return <Code2 size={16} />;
    }
  };

  const handleMouseEnter = () => {
    gsap.getTweensOf(".inner-ring").forEach((t: any) => t.pause());
    gsap.getTweensOf(".inner-item").forEach((t: any) => t.pause());
    gsap.getTweensOf(".outer-ring").forEach((t: any) => t.pause());
    gsap.getTweensOf(".outer-item").forEach((t: any) => t.pause());
  };

  const handleMouseLeave = () => {
    gsap.getTweensOf(".inner-ring").forEach((t: any) => t.resume());
    gsap.getTweensOf(".inner-item").forEach((t: any) => t.resume());
    gsap.getTweensOf(".outer-ring").forEach((t: any) => t.resume());
    gsap.getTweensOf(".outer-item").forEach((t: any) => t.resume());
  };

  return (
    <Section
      id="skills"
      className="mt-10 mb-10 overflow-hidden"
      ref={containerRef}
    >
      <div className="reveal-up mb-12 text-center md:text-left">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">
          Technical Arsenal
        </h2>
        <p className="text-gray-600 dark:text-gray-400 text-lg transition-colors">
          Orbiting around modern web technologies.
        </p>
      </div>

      <div
        className="hidden md:flex relative h-[600px] w-full items-center justify-center orbit-container perspective-1000"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="relative z-20 flex items-center justify-center w-24 h-24 rounded-full bg-white dark:bg-custom-dark border-4 border-indigo-100 dark:border-indigo-900/50 shadow-2xl shadow-indigo-500/50">
          <div className="core-glow absolute inset-0 bg-indigo-500/30 rounded-full blur-xl -z-10" />
          <Cpu size={40} className="text-indigo-600 dark:text-indigo-400" />
        </div>

        <div className="inner-ring absolute w-[280px] h-[280px] rounded-full border border-gray-200 dark:border-white/5 transform-gpu will-change-transform">
          {innerSkills.map((skill, i) => {
            // Calculate position on the circle
            const angle = (i / innerSkills.length) * 2 * Math.PI;
            const radius = 140; // Half of width/height
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={i}
                className="inner-item absolute top-1/2 left-1/2 flex items-center justify-center transform-gpu will-change-transform"
                style={{
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                }}
              >
                <div className="bg-white dark:bg-[#222] px-4 py-2 rounded-full border border-gray-100 dark:border-white/10 shadow-lg flex items-center gap-2 whitespace-nowrap hover:scale-110 transition-transform cursor-default hover:border-indigo-500/50">
                  <span className="text-indigo-500">
                    {getIcon(skill.category)}
                  </span>
                  <span className="text-sm font-semibold text-gray-800 dark:text-gray-200">
                    {skill.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="outer-ring absolute w-[500px] h-[500px] rounded-full border border-gray-200 dark:border-white/5 border-dashed transform-gpu will-change-transform">
          {outerSkills.map((skill, i) => {
            const angle = (i / outerSkills.length) * 2 * Math.PI;
            const radius = 250;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={i}
                className="outer-item absolute top-1/2 left-1/2 flex items-center justify-center transform-gpu will-change-transform"
                style={{
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                }}
              >
                <div className="bg-white dark:bg-[#222] px-5 py-3 rounded-full border border-gray-100 dark:border-white/10 shadow-xl flex items-center gap-3 whitespace-nowrap hover:scale-110 transition-transform cursor-default hover:border-indigo-500/50">
                  <span className="text-indigo-500">
                    {getIcon(skill.category)}
                  </span>
                  <span className="font-semibold text-gray-800 dark:text-gray-200">
                    {skill.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="absolute w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl -z-10" />
      </div>

      <div className="grid grid-cols-2 gap-4 md:hidden">
        {SKILLS.map((skill, index) => (
          <div
            key={index}
            className="reveal-up p-4 bg-white dark:bg-custom-dark/50 border border-gray-200 dark:border-white/5 rounded-xl flex items-center gap-3 shadow-sm"
          >
            <div className="text-indigo-500">{getIcon(skill.category)}</div>
            <div>
              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-200">
                {skill.name}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
