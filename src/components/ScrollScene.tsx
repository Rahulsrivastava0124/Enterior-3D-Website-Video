"use client";

import { useRef, useState, useEffect } from "react";
import CanvasSequence from "@/components/CanvasSequence";
import StorySections from "@/components/StorySections";
import Callouts from "@/components/Callouts";
import LoadingScreen from "@/components/LoadingScreen";

export default function ScrollScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (loadingProgress >= 100) {
      // Add a small delay before hiding the loader to ensure smooth transition
      const timer = setTimeout(() => setIsLoading(false), 500);
      return () => clearTimeout(timer);
    }
  }, [loadingProgress]);

  return (
    <>
      <LoadingScreen isLoading={isLoading} progress={loadingProgress} />
      
      <div ref={containerRef} className="relative w-full h-[400vh]">
        {/* Sticky canvas — frame sequence drawn here */}
        <CanvasSequence 
          containerRef={containerRef} 
          onProgress={setLoadingProgress} 
        />

        {/* Animated callout hotspots on top of the canvas */}
        <Callouts containerRef={containerRef} />

        {/* Storytelling text sections — fades in/out over the canvas */}
        <StorySections containerRef={containerRef} />
      </div>
    </>
  );
}
