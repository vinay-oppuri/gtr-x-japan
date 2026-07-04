"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STORIES = [
  {
    title: "THE MIDNIGHT LEGEND",
    subtitle: "R34 SKYLINE GT-R",
    text: "Born in Tokyo's golden era of street racing, the Skyline GT-R R34 is the high point of analog JDM performance. Refined on narrow mountain passes and highway loops, its twin-turbocharged RB26 engine and advanced four-wheel drive defined JDM street culture. This is the legend that started it all.",
    image: "/story-gtr-r34.png",
    pan: { x: "-5%", y: "-5%", scale: 1.1 },
  },
  {
    title: "TAKUMI ENGINE ARTISTRY",
    subtitle: "YOKOHAMA CRAFTSMANSHIP",
    text: "Every VR38DETT engine is built by hand by one of just five master craftsmen—the Takumi—in a cleanroom in Yokohama. This process is a direct link between human dedication and engineering excellence. It is the human soul inside a digital machine.",
    image: "/story-gtr-engine.png",
    pan: { x: "0%", y: "0%", scale: 1.15 },
  },
  {
    title: "THE SUPERCAR SLAYER",
    subtitle: "R35 MODERN PERFORMANCE",
    text: "The R35 GT-R brought the legend into the digital age. Built to master Japan's wet, unpredictable mountain roads, its computer-controlled grip and dual-turbo power earned it the name 'Godzilla' by defeating the world's most elite supercars. It cemented Japan's engineering supremacy.",
    image: "/story-gtr-r35.png",
    pan: { x: "5%", y: "-5%", scale: 1.1 },
  },
];

export default function StoryScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return;

    const ctx = gsap.context(() => {
      const triggers = gsap.utils.toArray(".story-text-block");

      triggers.forEach((trigger: any, index: number) => {
        ScrollTrigger.create({
          trigger: trigger,
          start: "top 60%",
          end: "bottom 40%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative min-h-screen bg-[#050507] border-t border-white/5"
    >
      {/* Container holding text content and sticky image side-by-side */}
      <div className="flex flex-col md:flex-row w-full">
        
        {/* Left Side: Editorial Scrollable Text */}
        <div 
          ref={leftRef}
          className="w-full md:w-1/2 flex flex-col items-center justify-start z-10 py-[20vh] md:py-[10vh]"
        >
          <div className="max-w-md w-full px-6 flex flex-col gap-[35vh] md:gap-[45vh]">
            {/* Main Section Header */}
            <div className="flex flex-col justify-center min-h-[30vh]">
              <span className="font-serif text-[10px] tracking-[0.45em] text-cherry uppercase mb-2">
                FROM SKYLINE TO LEGEND
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-[0.02em] text-white uppercase leading-tight">
                Two Generations.<br />One Bloodline.
              </h2>
            </div>
            
            {STORIES.map((story, i) => (
              <div
                key={story.title}
                className="story-text-block flex flex-col justify-center min-h-[40vh] transition-opacity duration-700"
                style={{
                  opacity: activeIndex === i ? 1 : 0.15,
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-[10px] font-sans tracking-[0.3em] text-accent-red font-semibold">
                    CHAPTER {i + 1}
                  </span>
                  <div className="h-px w-8 bg-white/20" />
                </div>
                
                <span className="font-serif text-[11px] tracking-[0.4em] text-white/50 mb-1 uppercase">
                  {story.subtitle}
                </span>
                
                <div className="overflow-hidden py-1 mb-6">
                  <motion.h3
                    animate={{
                      clipPath: activeIndex === i 
                        ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)" 
                        : "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
                      y: activeIndex === i ? 0 : 25
                    }}
                    transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                    className="font-serif text-3xl md:text-4xl font-bold tracking-[0.02em] text-white uppercase inline-block"
                  >
                    {story.title}
                  </motion.h3>
                </div>
                
                <p className="font-sans text-sm md:text-base leading-loose md:leading-8 text-white/60 font-light pr-4">
                  {story.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Pinned Cinematic Visual viewport */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-screen sticky top-0 bottom-0 overflow-hidden bg-[#0a0a0f] border-l border-white/5 select-none z-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ 
                opacity: 0.75, 
                scale: STORIES[activeIndex].pan.scale,
                x: STORIES[activeIndex].pan.x,
                y: STORIES[activeIndex].pan.y
              }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ 
                duration: 0.5, 
                ease: [0.25, 1, 0.5, 1] 
              }}
              className="absolute inset-0 w-full h-full"
            >
              <Image
                src={STORIES[activeIndex].image}
                alt={STORIES[activeIndex].title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Vignette gradients on image panel */}
          <div className="absolute inset-0 bg-linear-to-r from-[#050507] via-transparent to-transparent md:block hidden" />
          <div className="absolute inset-x-0 bottom-0 h-[15vh] bg-linear-to-t from-[#050507] to-transparent" />
          <div className="absolute inset-x-0 top-0 h-[15vh] bg-linear-to-b from-[#050507] to-transparent" />
        </div>

      </div>
    </section>
  );
}
