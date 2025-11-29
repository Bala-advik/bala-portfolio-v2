import React, { useRef, useEffect, forwardRef } from "react";
import gsap from "gsap";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

const Section = forwardRef<HTMLDivElement, SectionProps>(
  ({ children, className = "", id }, ref) => {
    const compRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      if (ref) {
        if (typeof ref === "function") {
          ref(compRef.current);
        } else {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current =
            compRef.current;
        }
      }
    }, [ref]);

    useEffect(() => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          ".reveal-up",
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: compRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }, compRef);

      return () => ctx.revert();
    }, []);

    return (
      <section
        id={id}
        ref={compRef}
        className={`py-12 md:py-20 px-6 md:px-12 max-w-7xl mx-auto ${className}`}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = "Section";

export default Section;
