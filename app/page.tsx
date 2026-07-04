"use client";

import { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TeaserSection from "@/components/TeaserSection";
import LocationGallery from "@/components/LocationGallery";
import StoryScroll from "@/components/StoryScroll";
import RevealSection from "@/components/RevealSection";
import Footer from "@/components/Footer";
import useSmoothScroll from "@/hooks/useSmoothScroll";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  // Initialize Lenis smooth scroll and sync with GSAP
  useSmoothScroll();

  // Force ScrollTrigger to recalculate layout offsets after preloading finishes
  useEffect(() => {
    if (loadingComplete) {
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [loadingComplete]);

  return (
    <>
      {/* Cinematic Intro Preloader */}
      <Preloader onComplete={() => setLoadingComplete(true)} />
      
      {/* Main Page Layout Wrapper */}
      <div
        className="relative flex flex-col min-h-screen w-full bg-[#050507] transition-opacity duration-1200 ease-in-out"
        style={{
          opacity: loadingComplete ? 1 : 0,
          pointerEvents: loadingComplete ? "auto" : "none",
        }}
      >
        {/* Floating blurred Navbar */}
        <Navbar />
        
        {/* Main Content */}
        <main className="grow w-full">
          
          {/* Hero Header */}
          <Hero />

          {/* Specs / Teaser Section */}
          <TeaserSection />
          
          {/* Horizontal scroll map gallery */}
          <LocationGallery />
          
          {/* Split-screen scrollytelling section */}
          <StoryScroll />
          
          {/* Gallery Intro Block */}
          <div id="gallery" className="bg-[#050507] py-24 px-6 md:px-12 border-t border-white/5 flex flex-col items-center text-center">
            <div className="max-w-2xl">
              <span className="font-serif text-[10px] tracking-[0.45em] text-cherry uppercase mb-3 block">
                MOMENTS ON THE MOUNTAIN
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-[0.02em] text-white uppercase mb-6">
                The Journey, In Frame
              </h2>
              <p className="font-sans text-xs md:text-sm tracking-[0.15em] text-white/50 uppercase leading-loose md:leading-8 font-light">
                Every mile through Japan, captured. Let the road speak.
              </p>
            </div>
          </div>

          {/* Reveal image banner 1 */}
          <RevealSection
            imageUrl="/nissan-r35.jpg"
            title="THE TOUGE RUN"
            subtitle="MOMENTS ON THE MOUNTAIN"
            description="Chasing apexes on Japan's steep, twisting mountain routes."
            wipeDirection="left-to-right"
            grayscale={true}
          />
          
          {/* Reveal image banner 2 */}
          <RevealSection
            imageUrl="https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=1920"
            title="THE SHUTOKO WIPE"
            subtitle="MOMENTS ON THE MOUNTAIN"
            description="Tracing concrete lanes beneath Tokyo's midnight expressways."
            wipeDirection="center-out"
            grayscale={false}
          />
          
          {/* Cinematic parallax footer */}
          <Footer />
        </main>
      </div>
    </>
  );
}
