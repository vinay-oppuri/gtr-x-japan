"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const IMAGES_TO_PRELOAD = [
  "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&q=80&w=1920", // Hero Cherry Blossom
  "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&q=80&w=1920", // Hero GT-R
  "https://images.unsplash.com/photo-1570116694381-01b6615b3c37?auto=format&fit=crop&q=80&w=1200", // Kawaguchiko
  "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&q=80&w=1200", // Arashiyama
  "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&q=80&w=1200", // Shirakawa-go
  "https://images.unsplash.com/photo-1542044896530-05d85be9b11a?auto=format&fit=crop&q=80&w=1200", // Nara
  "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1200", // Kinkaku-ji
  "https://images.unsplash.com/photo-1619556730248-cb75fb767fc3?auto=format&fit=crop&q=80&w=1200", // Shirahama
  "https://images.unsplash.com/photo-1601042879364-f3947d3f9c16?auto=format&fit=crop&q=80&w=1200", // Nikko
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1200", // Biei
  "https://images.unsplash.com/photo-1590253465356-b498740d1211?auto=format&fit=crop&q=80&w=1200", // Otaru
  "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1200", // Okinawa
  "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&q=80&w=1200", // R34 Heritage
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=1920", // Reveal 1
  "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=1920", // Reveal 2
  "https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=1920", // Footer
];

interface PreloaderProps {
  onComplete: () => void;
}

export default function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const totalImages = IMAGES_TO_PRELOAD.length;

    // Safety timeout: force loading completion after 6 seconds to ensure the user gets in
    const safetyTimer = setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsDone(true);
        onComplete();
      }, 600);
    }, 6000);

    const handleImageLoad = () => {
      loadedCount++;
      const currentProgress = Math.min(Math.round((loadedCount / totalImages) * 100), 100);
      
      // Update progress smoothly
      setProgress(currentProgress);

      if (loadedCount >= totalImages) {
        clearTimeout(safetyTimer);
        setTimeout(() => {
          setIsDone(true);
          onComplete();
        }, 800); // 800ms buffer for premium feel
      }
    };

    IMAGES_TO_PRELOAD.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = handleImageLoad;
      img.onerror = handleImageLoad; // Continue even if an image fails to load
    });

    return () => clearTimeout(safetyTimer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.9, ease: [0.85, 0, 0.15, 1] } 
          }}
          className="fixed inset-0 bg-[#050507] z-50 flex flex-col justify-between p-8 md:p-16 select-none"
        >
          {/* Top Row: Brand Info */}
          <div className="flex justify-between items-start">
            <div>
              <motion.h3 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 0.5, y: 0 }}
                transition={{ duration: 0.8 }}
                className="font-serif tracking-[0.2em] text-[10px] uppercase text-white/50"
              >
                Japan Editorial Series
              </motion.h3>
              <motion.h4
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 0.3, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="font-sans text-[8px] tracking-[0.35em] uppercase text-white/40 mt-1"
              >
                Vol. 01 — Nissan GT-R Legacy
              </motion.h4>
            </div>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              className="text-[9px] font-sans tracking-widest text-white/50 uppercase"
            >
              Est. 1969
            </motion.div>
          </div>

          {/* Center Column: Wordmark & Logo */}
          <div className="flex flex-col items-center justify-center text-center">
            <div className="overflow-hidden mb-2">
              <motion.h1 
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-5xl md:text-8xl font-bold tracking-[0.2em] text-white"
              >
                GT<span className="text-accent-red">R</span>
              </motion.h1>
            </div>
            <div className="overflow-hidden h-4">
              <motion.p
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="text-white/60 tracking-[0.5em] text-[9px] md:text-[11px] uppercase font-sans font-medium"
              >
                A Journey Through Japan
              </motion.p>
            </div>
          </div>

          {/* Bottom Row: Progress Meter */}
          <div className="flex flex-col gap-4">
            {/* Smooth progress bar */}
            <div className="w-full h-px bg-white/10 relative overflow-hidden">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-accent-red"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.2 }}
              />
            </div>

            <div className="flex justify-between items-end">
              <div className="text-[10px] text-white/30 tracking-widest font-sans">
                PRELOADING HIGH-DEFINITION VISUALS
              </div>
              
              <div className="overflow-hidden leading-none">
                <motion.span 
                  className="font-serif text-6xl md:text-8xl font-bold tracking-tight text-white/80 select-none block"
                  animate={{ y: 0 }}
                >
                  {progress.toString().padStart(3, "0")}
                </motion.span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
