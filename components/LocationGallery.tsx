"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LOCATIONS = [
  {
    index: "01",
    name: "Kawaguchiko",
    japanese: "河口湖",
    description: "Dawn breaks. Fuji watches. The GT-R waits.",
    image: "/kawaguchi.jpeg",
  },
  {
    index: "02",
    name: "Arashiyama",
    japanese: "嵐山",
    description: "Bamboo walls, engine idling, silence before the road ahead.",
    image: "/arashiyama.jpg",
  },
  {
    index: "03",
    name: "Shirakawa-go",
    japanese: "白川郷",
    description: "Steep thatch roofs, winter silence, twin turbos keeping warm.",
    image: "/shirakawago.jpg",
  },
  {
    index: "04",
    name: "Nara",
    japanese: "奈良",
    description: "Ancient stone lanterns, sacred deer, mechanical heartbeat.",
    image: "/nara.jpg",
  },
  {
    index: "05",
    name: "Kinkaku-ji",
    japanese: "金閣寺",
    description: "Golden pavilion, mirror waters, a shadow in the Kyoto dusk.",
    image: "/kinkaku-ji.jpg",
  },
  // {
  //   index: "06",
  //   name: "Shirahama",
  //   japanese: "白浜",
  //   description: "Pacific spray, coastal winds, tire tread meeting wet asphalt.",
  //   image: "/shirahama.jpg",
  // },
  {
    index: "06",
    name: "Nikko",
    japanese: "日光",
    description: "Red cedar shrines, mossy stone, ascending the cedar pass.",
    image: "/nikko.jpg",
  },
  // {
  //   index: "08",
  //   name: "Biei",
  //   japanese: "美瑛",
  //   description: "Endless summer meadows, a JDM icon cutting the landscape.",
  //   image: "/biei.jpg",
  // },
  {
    index: "07",
    name: "Otaru",
    japanese: "小樽",
    description: "Nostalgic gaslights, brick walls, north-canal reflection.",
    image: "/otaru.jpg",
  },
  {
    index: "08",
    name: "Okinawa",
    japanese: "沖縄",
    description: "Crystal ocean cliffside, sea spray, open sky, open road.",
    image: "/okinawa.jpg",
  },
];

export default function LocationGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const wrapWords = (text: string, className: string) => {
    return text.split(" ").map((word, i) => (
      <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
        <span className={`${className} inline-block`}>
          {word}
        </span>
      </span>
    ));
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isReduced) return; // Fall back to default CSS fade-ins for accessibility

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".gallery-panel");
      const getScrollDistance = () => {
        const totalWidth = containerRef.current?.scrollWidth || 0;
        const viewportWidth = window.innerWidth;
        return Math.max(0, totalWidth - viewportWidth);
      };

      // Master horizontal scroll tween
      const horizontalScroll = gsap.to(containerRef.current, {
        x: () => -getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
          invalidateOnRefresh: true,
          snap: {
            snapTo: 1 / (panels.length - 1),
            duration: { min: 0.2, max: 0.6 },
            delay: 0.15,
            ease: "power2.out",
          },
        },
      });

      // Synchronize the bottom progress bar
      gsap.to(progressRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          scrub: 1,
          start: "top top",
          end: () => `+=${getScrollDistance()}`,
        },
      });

      // Animate text reveals in each panel when it enters viewport
      panels.forEach((panel: any) => {
        const titleWords = panel.querySelectorAll(".title-word");
        const subtitle = panel.querySelector(".panel-subtitle");
        const descWords = panel.querySelector(".desc-word");
        const image = panel.querySelector(".panel-img");

        const textTl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            containerAnimation: horizontalScroll,
            start: "left 70%",
            toggleActions: "play none none reverse",
          },
        });

        textTl.fromTo(
          titleWords,
          { 
            yPercent: 100 
          },
          { 
            yPercent: 0, 
            duration: 0.8, 
            stagger: 0.03,
            ease: "power4.out" 
          }
        )
        .fromTo(
          subtitle,
          { opacity: 0, x: -20 },
          { opacity: 0.3, x: 0, duration: 0.6, ease: "power3.out" },
          "-=0.6"
        )
        .fromTo(
          descWords,
          { yPercent: 100 },
          { 
            yPercent: 0, 
            duration: 0.8, 
            stagger: 0.015,
            ease: "power3.out" 
          },
          "-=0.4"
        );

        // Zoom image slightly on scroll-through
        gsap.fromTo(
          image,
          { scale: 1 },
          {
            scale: 1.15,
            scrollTrigger: {
              trigger: panel,
              containerAnimation: horizontalScroll,
              start: "left right",
              end: "right left",
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="locations"
      ref={sectionRef}
      className="relative min-h-screen bg-[#050507] overflow-hidden"
    >
      {/* Header Info */}
      <div className="absolute top-12 left-6 md:left-12 z-30 pointer-events-none max-w-xl">
        <h4 className="font-serif text-[10px] tracking-[0.4em] text-cherry uppercase">
          TEN ROADS. ONE SOUL.
        </h4>
        <h2 className="font-serif text-2xl md:text-3xl font-semibold tracking-wider text-white mt-1 uppercase">
          Where the GT-R Belongs
        </h2>
        <p className="font-sans text-[9px] md:text-[10px] tracking-wide text-white/40 mt-2 uppercase leading-normal max-w-sm sm:max-w-md hidden sm:block">
          From snow-dusted villages to coastal cliffs, every corner of Japan tells a different story — and the GT-R was built to find all of them.
        </p>
      </div>

      <div className="absolute top-12 right-6 md:right-12 z-30 pointer-events-none flex items-center gap-2">
        <span className="font-sans text-[8px] tracking-[0.3em] text-white/40 uppercase">
          HORIZONTAL DRIFT
        </span>
        <div className="w-1.5 h-1.5 bg-accent-red rounded-full animate-pulse" />
      </div>

      {/* Main Track container (GSAP moves this on scroll) */}
      <div
        ref={containerRef}
        className="flex h-screen w-max items-center will-change-transform flex-row"
      >
        {LOCATIONS.map((loc) => (
          <div
            key={loc.index}
            data-cursor="view"
            className="gallery-panel w-screen h-screen shrink-0 relative overflow-hidden flex items-center px-8 md:px-24"
          >
            {/* Background image inside panel */}
            <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
              <div className="panel-img absolute inset-0 w-full h-full will-change-transform">
                <Image
                  src={loc.image}
                  alt={loc.name}
                  fill
                  sizes="100vw"
                  loading="lazy"
                  className="object-cover opacity-35 transition-opacity duration-700"
                />
              </div>
              {/* Radial gradient vignette overlay */}
              <div className="absolute inset-0 bg-linear-to-r from-[#050507] via-[#050507]/20 to-[#050507]" />
              <div className="absolute inset-0 bg-linear-to-t from-[#050507]/60 via-transparent to-[#050507]/80" />
            </div>

            {/* Typography Content */}
            <div className="relative z-10 max-w-4xl flex flex-col justify-center pointer-events-none select-none">
              {/* Location index & Japanese Subtitle */}
              <div className="flex items-baseline gap-4 mb-2">
                <span className="font-serif text-stroke-white text-4xl md:text-6xl font-bold tracking-widest leading-none">
                  {loc.index}
                </span>
                <span className="panel-subtitle font-serif text-white/30 text-xl tracking-[0.2em]">
                  {loc.japanese}
                </span>
              </div>

              {/* Location Title with mask container */}
              <div className="flex flex-wrap mb-6 overflow-hidden">
                <h2 className="panel-title font-serif text-5xl sm:text-8xl font-bold tracking-[0.02em] text-white uppercase leading-none flex flex-wrap">
                  {wrapWords(loc.name, "title-word")}
                </h2>
              </div>

              {/* Description */}
              <p className="panel-desc font-sans text-sm md:text-lg tracking-wide text-white/70 max-w-lg leading-loose md:leading-8 font-light border-l border-accent-red/40 pl-6 flex flex-wrap">
                {wrapWords(loc.description, "desc-word")}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Sleek bottom progress bar indicator */}
      <div className="absolute bottom-12 left-6 md:left-12 right-6 md:right-12 z-30 h-[2px] bg-white/10 origin-left">
        <div
          ref={progressRef}
          className="h-full bg-accent-red scale-x-0 origin-left"
          style={{ transformOrigin: "left" }}
        />
      </div>
    </section>
  );
}
