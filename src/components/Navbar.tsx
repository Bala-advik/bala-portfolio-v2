import React, { useEffect, useState } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import gsap from "gsap";

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    gsap.fromTo(
      "#navbar",
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.5, ease: "power4.out" }
    );
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Work", href: "#work" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScroll = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="navbar"
      className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4 px-4 transition-all duration-300"
    >
      <div className="backdrop-blur-xl bg-white/70 dark:bg-custom-dark/80 border border-black/5 dark:border-white/10 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-4xl shadow-lg transition-colors duration-300">
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => handleScroll("#about")}
        >
          <div className="bg-indigo-600 dark:bg-indigo-500 text-white p-1.5 rounded-lg shadow-md shadow-indigo-500/20">
            <span className="font-bold text-lg px-1 font-display">B</span>
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScroll(link.href)}
              className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase tracking-wide"
            >
              {link.name}
            </button>
          ))}

          <div className="w-px h-6 bg-gray-300 dark:bg-white/20 mx-4" />

          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-200"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-gray-700 dark:text-gray-200"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="text-gray-700 dark:text-gray-200"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white/95 dark:bg-[#1A1A1A]/95 backdrop-blur-xl border border-black/5 dark:border-white/10 rounded-2xl p-6 flex flex-col space-y-4 md:hidden animate-fade-in shadow-2xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleScroll(link.href)}
              className="text-left text-lg font-medium text-gray-800 dark:text-custom-light hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;