"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Magnetic from "./Magnetic";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // GSAP context for clean garbage collection on unmount
    const ctx = gsap.context(() => {
      // 1. Ken Burns Effect (On Load) - organic subtle acceleration curve
      gsap.fromTo(
        bgRef.current,
        { scale: 1 },
        { 
          scale: 1.15, 
          duration: 8, 
          ease: "cubic-bezier(0.4, 0.05, 0.65, 0.35)" 
        }
      );

      // On-load animation for text with mask reveal
      gsap.fromTo(
        ".hero-reveal-title",
        { 
          clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
          yPercent: 100 
        },
        { 
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)", 
          yPercent: 0, 
          duration: 1.4, 
          stagger: 0.15, 
          ease: "power4.out",
          delay: 0.5 
        }
      );

      // On-load animation for labels and CTA button
      gsap.fromTo(
        ".hero-reveal-label",
        { opacity: 0, y: 15 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: "power3.out",
          delay: 1.0 
        }
      );

      // On-load animation for scroll indicator
      gsap.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1, delay: 1.8 }
      );

      if (isReduced) return; // Skip heavy scroll animations if user prefers reduced motion

      // 2. Parallax Scroll Trigger animations
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
          pinSpacing: true, // Reserves space, releasing cleanly after scroll trigger finishes
        }
      });

      // Background layer shifts down slowly & scales up slightly on scroll
      timeline.to(bgRef.current, {
        yPercent: 15,
        scale: 1.25,
        ease: "none"
      }, 0);

      // Text scales down and fades out
      timeline.to(textRef.current, {
        opacity: 0,
        scale: 0.9,
        yPercent: -15,
        ease: "none"
      }, 0);

      // Hide scroll indicator instantly on scroll
      timeline.to(scrollIndicatorRef.current, {
        opacity: 0,
        y: 20,
        ease: "none"
      }, 0);

    }, containerRef);

    return () => ctx.revert(); // clean up all GSAP bindings
  }, []);

  const handleNavClick = (selector: string) => {
    const lenis = (window as any).lenis;
    if (lenis) {
      lenis.scrollTo(selector, { offset: 0, duration: 1.5 });
    }
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-[#050507] z-0"
    >
      {/* LAYER 1: Full-Bleed GT-R at Mt Fuji Sunrise Background (z-0) */}
      <div 
        ref={bgRef} 
        className="absolute inset-0 w-full h-full will-change-transform z-0"
      >
        <Image
          src="/bg-2.png"
          alt="Nissan GT-R at Mount Fuji with Cherry Blossoms"
          fill
          priority
          sizes="100vw"
          className="object-cover" style={{ transform: 'scaleX(-1)' }}
        />
        
        {/* LAYER 2: z-10 Dark Scrims, Vignettes, and Cinematic Color Grading */}
        {/* 1. Cinematic Color Grade (Teal shadows, Amber highlights, overlay mix-blend) */}
        <div className="absolute inset-0 bg-linear-to-tr from-[#0a2240]/40 via-transparent to-[#ffbe6e]/20 mix-blend-overlay pointer-events-none z-10" />

        {/* 2. Soft bottom-left vignette for text depth */}
        <div className="absolute inset-0 bg-linear-to-tr from-[#050507]/90 via-[#050507]/40 to-transparent pointer-events-none z-10" />

        {/* 3. Global subtle dark overlay at 30% */}
        <div className="absolute inset-0 bg-[#050507]/30 z-10 pointer-events-none" />
        
        {/* 4. Vertical gradient scrim */}
        <div className="absolute inset-0 bg-linear-to-t from-[#050507]/60 via-transparent to-[#050507]/20 z-10 pointer-events-none" />
        
        {/* 5. Soft Radial Vignette centering focus */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,5,7,0)_20%,rgba(5,5,7,0.65)_100%)] pointer-events-none z-10" />
      </div>

      {/* LAYER 3: z-20 Centered Headline Typography */}
      <div 
        ref={textRef}
        className="absolute inset-0 flex flex-col items-start justify-center text-left z-20 px-6 md:px-36 pointer-events-none select-none"
      >
        <div className="overflow-hidden mb-4">
          <h2 className="hero-reveal-label font-sans text-[10px] md:text-xs tracking-[0.45em] text-cherry uppercase font-medium">
            ENGINEERED IN JAPAN. BORN FOR THE MOUNTAINS.
          </h2>
        </div>
        <div className="overflow-hidden py-1">
          <h1 className="hero-reveal-title font-serif text-5xl sm:text-8xl font-black tracking-[-0.03em] text-white leading-[0.9] inline-block">
            THE ROAD IS JAPAN.
          </h1>
        </div>
        <div className="overflow-hidden -mt-3 md:mt-2 py-1">
          <h1 className="hero-reveal-title font-serif text-5xl sm:text-8xl font-black tracking-[-0.03em] text-white leading-[0.9] inline-block">
            THE SOUL IS <span className="text-stroke-white text-accent-red/90!">GT-R.</span>
          </h1>
        </div>
        <div className="overflow-hidden mt-8 text-left max-w-lg">
          <p className="hero-reveal-label font-sans text-[10px] md:text-xs tracking-widest text-white/80 uppercase leading-loose md:leading-8 font-light">
            Chasing sunrise across ancient touge passes, from the shadow of Mount Fuji to the streets of old Kyoto — behind the wheel of Japan's most iconic machine.
          </p>
        </div>
        
        {/* Clickable CTA Button */}
        <div className="hero-reveal-label mt-8 pointer-events-auto">
          <Magnetic strength={0.15}>
            <button
              onClick={() => handleNavClick("#locations")}
              className="px-7 py-3.5 rounded-full bg-accent-red hover:bg-white text-white hover:text-black font-sans text-[10px] font-semibold tracking-[0.25em] uppercase transition-all duration-300 shadow-lg hover:scale-103 hover:shadow-[0_0_30px_rgba(195,0,47,0.45)] cursor-pointer"
            >
              BEGIN THE JOURNEY
            </button>
          </Magnetic>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-30 pointer-events-none opacity-50 animate-[pulse_2s_infinite_ease-in-out]"
      >
        <span className="font-sans text-[8px] tracking-[0.5em] text-white/60 uppercase ml-[0.5em]">
          SCROLL TO DRIFT
        </span>
        <div className="w-px h-14 bg-white/10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-accent-red animate-[scrollIndicator_2s_infinite_linear]" />
        </div>
      </div>

      <style jsx global>{`
        @keyframes scrollIndicator {
          0% {
            top: -50%;
          }
          50% {
            top: 100%;
          }
          100% {
            top: 150%;
          }
        }
      `}</style>
    </section>
  );
}
