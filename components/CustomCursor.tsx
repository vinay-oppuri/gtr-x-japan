"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "motion/react";

export default function CustomCursor() {
  const [cursorType, setCursorType] = useState<"default" | "view" | "interactive">("default");
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Custom spring setup for smooth movement lag
  const springConfig = { damping: 30, stiffness: 350, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Enable global cursor styling
    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      
      // Check for elements wanting the "VIEW" badge
      const viewElement = target.closest('[data-cursor="view"]');
      if (viewElement) {
        setCursorType("view");
        return;
      }
      
      // Check for buttons/links
      const interactiveElement = target.closest("a, button, [role='button'], .interactive-hover");
      if (interactiveElement) {
        setCursorType("interactive");
        return;
      }

      setCursorType("default");
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  const [isTouchDevice, setIsTouchDevice] = useState(true);
  useEffect(() => {
    // Only mount on desktop/pointer-based systems
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  if (isTouchDevice) return null;

  return (
    <motion.div
      style={{
        x: cursorXSpring,
        y: cursorYSpring,
        translateX: "-50%",
        translateY: "-50%",
      }}
      className="fixed top-0 left-0 pointer-events-none z-50 flex items-center justify-center rounded-full transition-all duration-300"
      animate={{
        width: cursorType === "view" ? 80 : cursorType === "interactive" ? 40 : 18,
        height: cursorType === "view" ? 80 : cursorType === "interactive" ? 40 : 18,
        backgroundColor: cursorType === "view" 
          ? "rgba(225, 29, 72, 0.9)" // accent-red
          : cursorType === "interactive" 
            ? "rgba(255, 255, 255, 0.1)" 
            : "rgba(255, 255, 255, 0.08)",
        border: cursorType === "view" 
          ? "1px solid rgba(255, 255, 255, 0.2)"
          : cursorType === "interactive"
            ? "1px solid rgba(225, 29, 72, 0.4)" 
            : "1px solid rgba(255, 255, 255, 0.25)",
        backdropFilter: cursorType === "default" ? "blur(1px)" : "blur(2px)"
      }}
    >
      <AnimatePresence>
        {cursorType === "view" && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className="text-white text-[9px] font-sans font-bold tracking-[0.2em] uppercase pointer-events-none"
          >
            View
          </motion.span>
        )}
        {cursorType === "default" && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="w-1.5 h-1.5 bg-accent-red rounded-full pointer-events-none"
          />
        )}
        {cursorType === "interactive" && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="w-1.5 h-1.5 bg-white rounded-full pointer-events-none"
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
