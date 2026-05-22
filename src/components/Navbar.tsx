"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import Link from "next/link";
import clsx from "clsx";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    
    // Hide navbar when scrolling down, show when scrolling up
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    // Add glass background after scrolling a bit
    if (latest > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  });

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className={clsx(
        "fixed top-0 inset-x-0 z-50 transition-colors duration-300",
        scrolled ? "glass" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Brand */}
        <Link href="/" className="text-xl font-bold tracking-tight text-[#EDEDED]">
          LUMINA
        </Link>

        {/* Center Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#EDEDED]/80">
          <Link href="#overview" className="hover:text-[#C8A96B] transition-colors">Overview</Link>
          <Link href="#features" className="hover:text-[#C8A96B] transition-colors">Features</Link>
          <Link href="#materials" className="hover:text-[#C8A96B] transition-colors">Materials</Link>
          <Link href="#gallery" className="hover:text-[#C8A96B] transition-colors">Gallery</Link>
          <Link href="#contact" className="hover:text-[#C8A96B] transition-colors">Contact</Link>
        </nav>

        {/* CTA */}
        <Link 
          href="#book"
          className="px-6 py-2.5 rounded-full bg-[#EDEDED] text-[#050505] text-sm font-medium hover:bg-[#C8A96B] hover:text-white transition-all duration-300"
        >
          Book Consultation
        </Link>
      </div>
    </motion.header>
  );
}
