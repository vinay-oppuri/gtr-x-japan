"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    const ctx = gsap.context(() => {
      // Heavy parallax on the footer background image
      gsap.fromTo(
        bgRef.current,
        { yPercent: -20 },
        {
          yPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleBackToTop = () => {
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo("#hero", { duration: 2 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer
      id="footer"
      ref={containerRef}
      className="relative w-full min-h-[90vh] overflow-hidden bg-[#050507] flex flex-col justify-between p-8 md:p-16 border-t border-white/5"
    >
      {/* LAYER 1: Parallax Background Image */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-[120%] z-0 will-change-transform"
      >
        <Image
          src="/nissan-gtr35.jpg"
          alt="Nissan GT-R Glowing Tail Lights at Night"
          fill
          sizes="100vw"
          loading="lazy"
          className="object-cover opacity-20 filter brightness-50 contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#050507] via-transparent to-[#050507]" />
        <div className="absolute inset-0 bg-[#050507]/40" />
      </div>

      {/* LAYER 2: Editorial Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col justify-between flex-1 gap-12 select-none">
        
        {/* Top Section: Closing Call to Action & Back to Top */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div>
            <h4 className="font-serif text-[10px] tracking-[0.4em] text-cherry uppercase mb-2">
              峠 GT-R | JAPAN EDITION
            </h4>
            <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight max-w-lg uppercase mb-3">
              EVERY LEGEND STARTS WITH ONE DRIVE
            </h2>
            <p className="font-sans text-[10px] tracking-widest text-white/50 uppercase max-w-md font-light leading-relaxed">
              Japan gave the GT-R its spirit. The GT-R gives Japan its story.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Magnetic strength={0.3}>
              <button
                onClick={handleBackToTop}
                className="w-14 h-14 rounded-full border border-white/10 hover:border-white text-white hover:text-[#050507] hover:bg-white flex items-center justify-center transition-all duration-300 font-sans text-xs tracking-widest cursor-pointer"
              >
                ↑
              </button>
            </Magnetic>
            <span className="font-sans text-[9px] tracking-[0.3em] text-white/40 uppercase hidden sm:inline">
              RETURN TO SUMMIT
            </span>
          </div>
        </div>

        {/* Middle Section: Massive Center Headline */}
        <div className="text-center my-6">
          <h1 className="font-serif text-5xl sm:text-7xl md:text-9xl font-bold tracking-[0.03em] leading-none text-white/5">
            THE ROAD <span className="text-stroke-white opacity-40">CONTINUES</span>
          </h1>
        </div>

        {/* Bottom Section: Links & Metadata */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-8 text-[11px] font-sans tracking-[0.2em] text-white/40 uppercase">
          
          {/* Copyright / Stamp */}
          <div className="flex flex-col gap-1 items-center md:items-start">
            <span className="text-white/60 font-medium">© {new Date().getFullYear()} Japan x GT-R Series.</span>
            <span className="text-[9px] text-white/20">All Rights Reserved. High-End Automotive Storytelling.</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6">
            {["Instagram", "YouTube", "Twitter / X", "Vercel"].map((item) => (
              <Magnetic key={item} strength={0.15}>
                <a
                  href="#"
                  className="hover:text-white transition-colors duration-300 relative py-1 group"
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-accent-red transition-all duration-300 group-hover:w-full" />
                </a>
              </Magnetic>
            ))}
          </div>

          {/* Location / Tech Stamp */}
          <div className="text-right flex flex-col gap-1 items-center md:items-end">
            <span className="text-white/60">NEXT.JS 16 x TAILWIND V4</span>
            <span className="text-[9px] text-white/20">60 FPS GSAP SCROLLTICKER</span>
          </div>

        </div>

      </div>
    </footer>
  );
}
