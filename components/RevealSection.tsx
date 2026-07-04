"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RevealSectionProps {
  id?: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  description: string;
  wipeDirection?: "left-to-right" | "center-out";
  grayscale?: boolean;
}

export default function RevealSection({
  id,
  imageUrl,
  title,
  subtitle,
  description,
  wipeDirection = "left-to-right",
  grayscale = false,
}: RevealSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      // Define initial clip path coordinates
      const initialClip =
        wipeDirection === "left-to-right"
          ? "polygon(0 0, 0 0, 0 100%, 0 100%)"
          : "polygon(50% 0, 50% 0, 50% 100%, 50% 100%)";

      gsap.set(wrapperRef.current, { clipPath: initialClip });

      if (isReduced) {
        // Reduced motion fallback: Simple fade in
        gsap.set(wrapperRef.current, { 
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          opacity: 0 
        });
        gsap.to(wrapperRef.current, {
          opacity: 1,
          duration: 1.2,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 70%",
            once: true,
          },
        });
        return;
      }

      // Master Timeline for Scroll-triggered Wipe
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%", // Trigger when top of section is 75% down the viewport (approx 25-30% visible)
          once: true,
        },
      });

      // Animate clip path to cover full container
      tl.to(wrapperRef.current, {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        duration: 1.8,
        ease: "power4.inOut",
      });

      // Animate image zoom and filters concurrently
      if (grayscale) {
        tl.fromTo(
          imageRef.current,
          { 
            filter: "grayscale(100%) brightness(0.4) contrast(1.1)",
            scale: 1.15 
          },
          {
            filter: "grayscale(0%) brightness(0.6) contrast(1.0)",
            scale: 1,
            duration: 2.2,
            ease: "power3.out",
          },
          "-=1.5"
        );
      } else {
        tl.fromTo(
          imageRef.current,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 2,
            ease: "power3.out",
          },
          "-=1.5"
        );
      }

      // Slide and fade in the overlay text labels
      const label1 = containerRef.current?.querySelector(".reveal-label-1");
      const label2 = containerRef.current?.querySelector(".reveal-label-2");
      const labels = [label1, label2].filter(Boolean) as Element[];
      if (labels.length > 0) {
        tl.fromTo(
          labels,
          { opacity: 0, y: 15 },
          {
            opacity: 1,
            y: 0,
            duration: 1.0,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=1.4"
        );
      }

      // Mask reveal for the headline title
      const headline = containerRef.current?.querySelector(".reveal-headline");
      if (headline) {
        tl.fromTo(
          headline,
          { 
            clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
            yPercent: 100 
          },
          {
            clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
            yPercent: 0,
            duration: 1.2,
            ease: "power4.out",
          },
          "-=1.2"
        );
      }

    }, containerRef);

    return () => ctx.revert();
  }, [wipeDirection, grayscale]);

  return (
    <section
      id={id}
      ref={containerRef}
      className="relative w-full h-[65vh] md:h-[80vh] overflow-hidden bg-[#050507] py-4"
    >
      <div
        ref={wrapperRef}
        className="relative w-full h-full overflow-hidden will-change-[clip-path]"
        style={{ WebkitClipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)" }} // Safari support
      >
        {/* Full screen background Image */}
        <div ref={imageRef} className="absolute inset-0 w-full h-full will-change-transform">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover"
          />
        </div>

        {/* Dark overlay with linear vertical gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-[#050507] via-transparent to-[#050507]/60" />

        {/* Text content centering container */}
        <div
          ref={textRef}
          className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 z-10 select-none pointer-events-none"
        >
          <span className="reveal-label-1 font-serif text-[10px] md:text-xs tracking-[0.45em] text-cherry uppercase mb-3">
            {subtitle}
          </span>
          <div className="overflow-hidden py-2 mb-6">
            <h2 className="reveal-headline font-serif text-4xl sm:text-5xl md:text-7xl font-bold tracking-[0.02em] text-white uppercase leading-none inline-block">
              {title}
            </h2>
          </div>
          <p className="reveal-label-2 font-sans text-xs md:text-sm tracking-[0.2em] text-white/50 uppercase max-w-xl leading-loose md:leading-8">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
