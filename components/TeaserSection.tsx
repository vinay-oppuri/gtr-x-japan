"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";

export default function TeaserSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const specsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      if (isReduced) {
        // Reduced motion fallback: Simple fade in
        gsap.fromTo(
          [imageRef.current, specsRef.current],
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.2,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              once: true,
            },
          }
        );
        return;
      }

      // Scroll-triggered staggered reveal
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%", // Starts when section top reaches 70% of viewport
          once: true,
        },
      });

      tl.fromTo(
        imageRef.current,
        { opacity: 0, x: -50, scale: 0.95 },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          duration: 1.4,
          ease: "power4.out",
        }
      ).fromTo(
        specsRef.current,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: "power3.out",
        },
        "-=1.0"
      );

      // Add a subtle drift effect on scroll
      const bgText = containerRef.current?.querySelector(".teaser-bg-text");
      if (bgText) {
        gsap.fromTo(
          bgText,
          { yPercent: 10 },
          {
            yPercent: -15,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (selector: string) => {
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(selector, { offset: 0, duration: 1.5 });
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen bg-[#050507] overflow-hidden flex flex-col justify-center py-24 px-6 md:px-12 z-10 border-t border-white/5"
    >
      {/* Huge subtle background text */}
      <div className="teaser-bg-text absolute left-6 md:left-12 bottom-6 text-8xl font-serif font-bold text-white/2 uppercase select-none pointer-events-none leading-none z-0">
        Nissan
      </div>

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        
        {/* Left Side: Cinematic GT-R R35 Image Card */}
        <div 
          ref={imageRef} 
          className="relative w-full aspect-4/3 md:aspect-16/10 bg-[#0c0c10] border border-white/5 rounded-lg overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
        >
          <Image
            src="/nissan-r35.jpg"
            alt="Nissan GT-R R35 Nismo"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-1000 group-hover:scale-105 filter brightness-[0.85] contrast-[1.05]"
          />
          {/* Subtle gradient overlay inside the image card */}
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-6 left-6">
            <span className="font-serif text-[10px] tracking-[0.3em] text-cherry uppercase">
              ENGINEERED SPIRIT
            </span>
            <h3 className="font-serif text-2xl font-bold tracking-wide text-white uppercase mt-1">
              SPEED & SPIRIT
            </h3>
          </div>
        </div>

        {/* Right Side: Specifications Table */}
        <div ref={specsRef} className="flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[10px] font-sans tracking-[0.3em] text-accent-red font-semibold">
              SPECIFICATIONS
            </span>
            <div className="h-px w-8 bg-white/20" />
          </div>

          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white uppercase leading-none mb-4">
            SPEED & <span className="text-stroke-white opacity-40">SPIRIT</span>
          </h2>
          
          <p className="font-sans text-xs md:text-sm tracking-widest text-white/50 max-w-lg leading-loose md:leading-8 mb-8 font-light">
            The GT-R VR38DETT is a product of its environment—built to dominate the wet, twisting mountain switchbacks of the Japanese archipelago. A machine engineered for the roads that shaped it.
          </p>

          <div className="divide-y divide-white/5 font-sans text-sm tracking-wider uppercase text-white/70">
            {[
              { label: "Engine", val: "3.8L Twin-Turbo V6 (VR38DETT)" },
              { label: "Power Output", val: "600 HP (608 PS) @ 6,800 RPM" },
              { label: "Peak Torque", val: "481 LB-FT (652 N·m) @ 3,600-5,600 RPM" },
              { label: "Drivetrain", val: "ATTESA E-TS All-Wheel Drive" },
              { label: "Transmission", val: "6-Speed Dual-Clutch (GR6)" },
              { label: "0-100 KM/H (0-62 MPH)", val: "2.8 Seconds" },
              { label: "Top Velocity", val: "315 KM/H (196 MPH)" },
              { label: "Nürburgring Lap", val: "7:08.679 (Nordschleife)" },
            ].map((spec) => (
              <div key={spec.label} className="py-4 flex justify-between gap-4">
                <span className="text-white/40 font-light">{spec.label}</span>
                <span className="text-white font-medium text-right">{spec.val}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-6">
            <Magnetic strength={0.2} range={40}>
              <button
                onClick={() => handleNavClick("#locations")}
                className="px-6 py-3 rounded-full bg-accent-red hover:bg-white text-white hover:text-black font-sans text-[10px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-lg cursor-pointer"
              >
                LAUNCH JOURNEY
              </button>
            </Magnetic>
          </div>
        </div>

      </div>
    </section>
  );
}
