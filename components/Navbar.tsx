"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Magnetic from "./Magnetic";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Transition to pill when scrolled past 120px
      if (window.scrollY > 120) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const handleNavClick = (selector: string) => {
    setIsMenuOpen(false);
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(selector, { offset: 0, duration: 1.5 });
    } else {
      const element = document.querySelector(selector);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { number: "01", label: "Locations", id: "#locations" },
    { number: "02", label: "Heritage", id: "#story" },
    { number: "03", label: "Gallery", id: "#gallery" },
    { number: "04", label: "Contact", id: "#footer" },
  ];

  return (
    <>
      <AnimatePresence mode="wait">
        {!isScrolled ? (
          /* 1. Full Navbar (Header style over Hero) */
          <motion.nav
            key="full-nav"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full z-40 py-6 px-6 md:px-12 bg-transparent border-b border-white/0"
          >
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              {/* Brand Logo */}
              <div
                onClick={() => handleNavClick("#hero")}
                className="cursor-pointer flex items-center gap-3 group pointer-events-auto"
              >
                <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white">
                  <span className="text-accent-red transition-transform duration-300 group-hover:rotate-12 inline-block mr-1">峠</span>GT-R
                </span>
                <span className="font-sans text-[8px] tracking-[0.45em] text-white/40 uppercase hidden sm:inline border-l border-white/20 pl-4 ml-2">
                  JAPAN EDITION
                </span>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center gap-10 text-[10px] font-semibold tracking-[0.35em] text-white/70 uppercase font-sans">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-white transition-colors duration-300 relative py-1 group cursor-pointer uppercase"
                  >
                    {link.label}
                    <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-red transition-all duration-300 group-hover:w-full" />
                  </button>
                ))}
              </div>

              {/* CTA */}
              <Magnetic strength={0.2} range={40}>
                <button
                  onClick={() => handleNavClick("#locations")}
                  className="hidden md:block px-5 py-2.5 rounded-full bg-white/10 hover:bg-white text-white hover:text-black font-sans text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 border border-white/5 hover:border-white shadow-lg cursor-pointer"
                >
                  BEGIN THE JOURNEY
                </button>
              </Magnetic>
            </div>
          </motion.nav>
        ) : (
          /* 2. Scrolled Floating Pill Button */
          <motion.div
            key="pill-nav"
            initial={{ y: -30, x: isMobile ? "-50%" : "0%", opacity: 0, scale: 0.9 }}
            animate={{ y: 0, x: isMobile ? "-50%" : "0%", opacity: 1, scale: 1 }}
            exit={{ y: -30, x: isMobile ? "-50%" : "0%", opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed top-6 left-1/2 md:left-auto md:right-6 z-40 pointer-events-auto"
          >
            <Magnetic strength={0.15} range={30}>
              <button
                onClick={() => setIsMenuOpen(true)}
                className="bg-[#050507]/90 border border-white/10 hover:border-white/20 rounded-full px-6 py-3 backdrop-blur-md flex items-center gap-3 cursor-pointer shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:bg-[#0c0c10] transition-all duration-300 group"
              >
                {/* Burger Icon */}
                <div className="flex flex-col gap-1.5 justify-center items-center w-4 h-3">
                  <span className="w-4 h-[1.5px] bg-white transition-transform duration-300 group-hover:translate-y-px" />
                  <span className="w-3 h-[1.5px] bg-white transition-transform duration-300 self-end group-hover:w-4 group-hover:-translate-y-px" />
                </div>
                {/* Menu Text */}
                <span className="font-serif text-[10px] font-bold tracking-[0.25em] text-white uppercase flex items-center">
                  MENU
                </span>
              </button>
            </Magnetic>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Full-Screen Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 w-screen h-screen z-50 bg-[#050507]/95 backdrop-blur-xl flex flex-col justify-between p-8 md:p-16 select-none"
          >
            {/* Top row: Logo and Close Button */}
            <div className="flex justify-between items-start w-full">
              <div className="flex items-center gap-3">
                <span className="font-serif text-2xl font-bold tracking-[0.2em] text-white">
                  <span className="text-accent-red mr-1">峠</span>GT-R
                </span>
                <span className="font-sans text-[8px] tracking-[0.45em] text-white/40 uppercase hidden sm:inline border-l border-white/20 pl-4 ml-2">
                  JAPAN EDITION
                </span>
              </div>

              <Magnetic strength={0.2} range={35}>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white rounded-full px-5 py-2.5 font-sans text-[9px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-2"
                >
                  CLOSE ✕
                </button>
              </Magnetic>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-6 md:gap-8 items-start my-auto pl-4 md:pl-12">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.id}
                  initial={{ x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.5, ease: "easeOut" }}
                  className="group flex items-baseline gap-4 md:gap-6"
                >
                  <span className="font-sans text-xs md:text-sm font-semibold tracking-wider text-accent-red/80">
                    {link.number}
                  </span>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold tracking-[0.03em] text-white hover:text-cherry transition-colors duration-300 text-left uppercase cursor-pointer"
                  >
                    {link.label}
                  </button>
                </motion.div>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col sm:flex-row justify-between items-center border-t border-white/5 pt-8 gap-4 w-full text-[9px] font-sans tracking-[0.2em] text-white/40 uppercase">
              <div>
                JAPAN x NISSAN GT-R EDITORIAL
              </div>
              <div className="flex gap-6">
                {["Instagram", "YouTube", "Twitter / X"].map((social) => (
                  <a
                    key={social}
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-white transition-colors duration-300"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
