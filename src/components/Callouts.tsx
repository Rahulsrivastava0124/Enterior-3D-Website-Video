"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import anime from "animejs";

// Each callout definition: position on screen (%), scroll range to show, label/desc
const CALLOUTS = [
  // Section 1 — Hero (0–15%): full kitchen overview
  {
    id: "handle",
    sectionRange: [0.02, 0.14],
    x: "62%",
    y: "42%",
    label: "Brushed Steel Handles",
    desc: "Anti-fingerprint finish",
    icon: "◈",
  },
  {
    id: "cabinet-top",
    sectionRange: [0.02, 0.14],
    x: "78%",
    y: "22%",
    label: "Overhead Cabinets",
    desc: "Soft-close hinges",
    icon: "◈",
  },

  // Section 2 — Storage (15–35%): drawers and base cabinets
  {
    id: "drawer-slides",
    sectionRange: [0.18, 0.33],
    x: "55%",
    y: "58%",
    label: "Full-Extension Drawer Slides",
    desc: "100% smooth pull-out system",
    icon: "◈",
  },
  {
    id: "base-cabinet",
    sectionRange: [0.18, 0.33],
    x: "72%",
    y: "68%",
    label: "Deep Base Cabinets",
    desc: "Modular internal organisation",
    icon: "◈",
  },
  {
    id: "corner-unit",
    sectionRange: [0.18, 0.33],
    x: "36%",
    y: "55%",
    label: "Magic Corner Unit",
    desc: "Zero wasted space",
    icon: "◈",
  },

  // Section 3 — Countertop (35–55%): surface material
  {
    id: "marble-surface",
    sectionRange: [0.38, 0.53],
    x: "50%",
    y: "48%",
    label: "Calacatta Marble",
    desc: "10mm bookmatched slab",
    icon: "◈",
  },
  {
    id: "edge-profile",
    sectionRange: [0.38, 0.53],
    x: "68%",
    y: "52%",
    label: "Waterfall Edge Profile",
    desc: "Seamless mitered joint",
    icon: "◈",
  },

  // Section 4 — Lighting (55–75%): LED under-cabinet
  {
    id: "led-strip",
    sectionRange: [0.58, 0.73],
    x: "42%",
    y: "56%",
    label: "LED Recess Channel",
    desc: "2700K warm white · Dimmable",
    icon: "◈",
  },
  {
    id: "ambient",
    sectionRange: [0.58, 0.73],
    x: "65%",
    y: "34%",
    label: "Ambient Cove Light",
    desc: "Touch-sensor control",
    icon: "◈",
  },

  // Section 5 — Final (75–100%): full composition
  {
    id: "hood",
    sectionRange: [0.80, 0.99],
    x: "70%",
    y: "20%",
    label: "Telescopic Chimney Hood",
    desc: "900m³/hr extraction",
    icon: "◈",
  },
  {
    id: "island",
    sectionRange: [0.80, 0.99],
    x: "50%",
    y: "60%",
    label: "Kitchen Island",
    desc: "Integrated induction hob",
    icon: "◈",
  },
];

interface CalloutItem {
  id: string;
  sectionRange: [number, number];
  x: string;
  y: string;
  label: string;
  desc: string;
  icon: string;
}

function Callout({ item, visible }: { item: CalloutItem; visible: boolean }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<anime.AnimeInstance | null>(null);
  const pulseAnimRef = useRef<anime.AnimeInstance | null>(null);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!dotRef.current || !lineRef.current || !labelRef.current || !pulseRef.current) return;

    if (animRef.current) animRef.current.pause();
    if (pulseAnimRef.current) pulseAnimRef.current.pause();

    if (visible) {
      // Reset initial state
      anime.set([dotRef.current, lineRef.current, labelRef.current, pulseRef.current], {
        opacity: 0,
      });
      anime.set(lineRef.current, { scaleX: 0 });
      anime.set(labelRef.current, { translateY: 8 });

      // Staggered entrance
      animRef.current = anime.timeline({ easing: "easeOutExpo" })
        .add({
          targets: dotRef.current,
          opacity: [0, 1],
          scale: [0.3, 1],
          duration: 400,
        })
        .add({
          targets: lineRef.current,
          opacity: [0, 1],
          scaleX: [0, 1],
          duration: 350,
          easing: "easeOutCubic",
        }, "-=100")
        .add({
          targets: labelRef.current,
          opacity: [0, 1],
          translateY: [8, 0],
          duration: 350,
        }, "-=200");

      // Continuous pulse on dot
      pulseAnimRef.current = anime({
        targets: pulseRef.current,
        opacity: [0.7, 0],
        scale: [1, 2.6],
        duration: 1600,
        loop: true,
        easing: "easeOutExpo",
      });
    } else {
      // Fade out
      animRef.current = anime({
        targets: [dotRef.current, lineRef.current, labelRef.current, pulseRef.current],
        opacity: 0,
        duration: 250,
        easing: "easeInQuad",
      });
    }
  }, [visible]);

  return (
    <div
      className="absolute pointer-events-none select-none"
      style={{ left: item.x, top: item.y, transform: "translate(-50%, -50%)" }}
    >
      {/* Pulse ring */}
      <div
        ref={pulseRef}
        className="absolute inset-0 rounded-full bg-[#C8A96B]/50 opacity-0"
        style={{ width: 12, height: 12, left: -1, top: -1 }}
      />

      {/* Dot */}
      <div
        ref={dotRef}
        className="relative w-2.5 h-2.5 rounded-full bg-[#C8A96B] border border-[#C8A96B]/60 opacity-0 z-10"
        style={{ boxShadow: "0 0 8px 2px rgba(200,169,107,0.5)" }}
      />

      {/* Connector line + Label */}
      <div className="absolute top-1/2 left-3 flex items-center gap-2" style={{ transform: "translateY(-50%)" }}>
        {/* Line */}
        <div
          ref={lineRef}
          className="h-px bg-[#C8A96B]/60 opacity-0 origin-left"
          style={{ width: 40 }}
        />

        {/* Label card */}
        <div
          ref={labelRef}
          className="opacity-0 whitespace-nowrap"
        >
          <div className="bg-[#0A0A0C]/80 backdrop-blur border border-[#C8A96B]/20 rounded-lg px-3 py-2 shadow-xl">
            <p className="text-[#C8A96B] text-xs font-semibold tracking-wider uppercase">{item.label}</p>
            <p className="text-[#EDEDED]/60 text-[10px] mt-0.5 font-light">{item.desc}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Callouts({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const [progress, setProgress] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setProgress(v);
  });

  return (
    <div className="absolute inset-0 pointer-events-none z-20">
      <div className="sticky top-0 w-full h-screen overflow-hidden">
        {CALLOUTS.map((item) => {
          const visible = progress >= item.sectionRange[0] && progress <= item.sectionRange[1];
          return <Callout key={item.id} item={item as CalloutItem} visible={visible} />;
        })}
      </div>
    </div>
  );
}
