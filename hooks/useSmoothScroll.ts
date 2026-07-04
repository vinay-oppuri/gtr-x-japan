"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function useSmoothScroll() {
  useEffect(() => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      console.log("Reduced motion preferred: Lenis smooth scroll and heavy animations disabled.");
      return;
    }

    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Smooth exponential deceleration
      wheelMultiplier: 1.1,
      touchMultiplier: 1.5,
    });

    // Update ScrollTrigger on scroll
    lenis.on("scroll", () => {
      ScrollTrigger.update();
    });

    // Connect Lenis to the GSAP Ticker
    const tickerUpdate = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    // Expose lenis globally for simple scrollTo utilities if needed
    (window as any).lenis = lenis;

    // Refresh ScrollTrigger to calculate offsets correctly after rendering
    ScrollTrigger.refresh();

    // Clean up
    return () => {
      gsap.ticker.remove(tickerUpdate);
      lenis.destroy();
      (window as any).lenis = undefined;
    };
  }, []);
}
