"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import clsx from "clsx";

// Helper component for fading text in and out based on scroll progress within a section
function FadeSection({
  children,
  progress,
  range,
  className,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number, number, number];
  className?: string;
}) {
  // range: [startFadeIn, fullyVisible, startFadeOut, fullyHidden]
  const opacity = useTransform(progress, range, [0, 1, 1, 0]);
  const y = useTransform(progress, range, [40, 0, 0, -40]);

  return (
    <motion.div
      style={{ opacity, y }}
      className={clsx("flex flex-col", className)}
    >
      {children}
    </motion.div>
  );
}

export default function StorySections({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  
  // Track scroll progress across the entire 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="absolute inset-0 z-10 pointer-events-none">
      {/* 
        Sticky container: text overlays stay in the viewport 
        while the parent 400vh div in ScrollScene scrolls.
      */}
      <div className="sticky top-0 w-full h-screen flex flex-col justify-center items-center px-6 md:px-20 pointer-events-none">
        
        {/* SECTION 1 — HERO INTRO (0–15%) */}
        <FadeSection
          progress={scrollYProgress}
          range={[0, 0.02, 0.1, 0.15]}
          className="absolute left-6 md:left-20 max-w-2xl text-left"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#EDEDED] mb-6 drop-shadow-2xl">
            Designed Around <br />
            <span className="font-semibold text-white">Modern Living</span>
          </h1>
          <p className="text-lg md:text-xl text-[#EDEDED]/80 font-light mb-10 drop-shadow-md">
            Luxury modular kitchens crafted with precision, elegance, and intelligent functionality.
          </p>
          <div className="flex items-center justify-start gap-6 pointer-events-auto">
            <button className="px-8 py-3 rounded-full bg-[#EDEDED] text-[#050505] text-sm font-medium hover:bg-[#C8A96B] hover:text-white transition-all duration-300">
              Explore Design
            </button>
            <button className="px-8 py-3 rounded-full border border-[#EDEDED]/30 text-[#EDEDED] text-sm font-medium hover:bg-[#EDEDED]/10 transition-all duration-300 backdrop-blur-sm">
              View Modules
            </button>
          </div>
        </FadeSection>

        {/* SECTION 2 — STORAGE SHOWCASE (15–35%) */}
        <FadeSection
          progress={scrollYProgress}
          range={[0.18, 0.22, 0.3, 0.35]}
          className="absolute left-6 md:left-20 max-w-md text-left"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4 drop-shadow-2xl">
            Smart Storage Architecture
          </h2>
          <p className="text-[#EDEDED]/80 text-lg font-light leading-relaxed drop-shadow-md">
            Every cabinet is engineered for accessibility, organization, and seamless usability.
          </p>
        </FadeSection>

        {/* SECTION 3 — COUNTERTOP MATERIALS (35–55%) */}
        <FadeSection
          progress={scrollYProgress}
          range={[0.38, 0.42, 0.5, 0.55]}
          className="absolute left-6 md:left-20 max-w-md text-left"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-white mb-4 drop-shadow-2xl">
            Crafted With Premium Materials
          </h2>
          <p className="text-[#EDEDED]/80 text-lg font-light leading-relaxed drop-shadow-md">
            Elegant surfaces engineered for durability, luxury, and timeless aesthetics.
          </p>
        </FadeSection>

        {/* SECTION 4 — LIGHTING EXPERIENCE (55–75%) */}
        <FadeSection
          progress={scrollYProgress}
          range={[0.58, 0.62, 0.7, 0.75]}
          className="absolute left-6 md:left-20 max-w-md text-left"
        >
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-[#C8A96B] mb-4 drop-shadow-2xl">
            Ambient Illumination
          </h2>
          <p className="text-[#EDEDED]/90 text-lg font-light leading-relaxed drop-shadow-md">
            Integrated lighting enhances depth, atmosphere, and modern sophistication.
          </p>
        </FadeSection>

        {/* SECTION 5 — FINAL HERO REVEAL (75–100%) */}
        <FadeSection
          progress={scrollYProgress}
          range={[0.78, 0.85, 1, 1]}
          className="absolute left-6 md:left-20 max-w-2xl text-left"
        >
          <h2 className="text-4xl md:text-6xl font-semibold tracking-tight text-white mb-6 drop-shadow-2xl">
            Built For Everyday Luxury
          </h2>
          <p className="text-xl text-[#EDEDED]/80 font-light mb-10 drop-shadow-md">
            Crafted with precision. Designed for modern lifestyles.
          </p>
          <div className="flex items-center justify-start gap-6 pointer-events-auto">
            <button className="px-8 py-3 rounded-full bg-[#C8A96B] text-white text-sm font-medium hover:bg-[#b09255] transition-all duration-300 shadow-lg shadow-[#C8A96B]/20">
              Book Consultation
            </button>
            <button className="px-8 py-3 rounded-full border border-[#EDEDED]/30 text-[#EDEDED] text-sm font-medium hover:bg-[#EDEDED]/10 transition-all duration-300 backdrop-blur-sm">
              Download Catalogue
            </button>
          </div>
        </FadeSection>

      </div>
    </div>
  );
}
