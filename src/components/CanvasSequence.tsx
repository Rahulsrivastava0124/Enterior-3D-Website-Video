"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAME_COUNT = 180;

export default function CanvasSequence({ 
  containerRef,
  onProgress
}: { 
  containerRef: React.RefObject<HTMLDivElement | null>,
  onProgress?: (progress: number) => void
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const playhead = { frame: 1 };
    const images: HTMLImageElement[] = [];
    let imagesLoaded = 0;

    const renderFrame = (index: number) => {
      if (images[index - 1] && images[index - 1].complete) {
        const img = images[index - 1];
        
        // Calculate dimensions to "cover" the canvas like object-fit: cover
        const canvasRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        
        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
          drawWidth = canvas.width;
          drawHeight = canvas.width / imgRatio;
          offsetX = 0;
          offsetY = (canvas.height - drawHeight) / 2;
        } else {
          drawWidth = canvas.height * imgRatio;
          drawHeight = canvas.height;
          offsetX = (canvas.width - drawWidth) / 2;
          offsetY = 0;
        }

        // Use high-quality image smoothing
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        
        // Add a subtle dark overlay to blend with the dark theme
        ctx.fillStyle = "rgba(5, 5, 5, 0.3)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };

    // Set canvas dimensions using devicePixelRatio for high-quality rendering
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      renderFrame(playhead.frame);
    };

    window.addEventListener("resize", resizeCanvas);

    // Preload images
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Ensure the number is padded to 4 digits (e.g., 0001, 0180)
      const paddedIndex = i.toString().padStart(4, "0");
      img.src = `/frames/${paddedIndex}.jpg`;
      img.onload = () => {
        imagesLoaded++;
        if (onProgress) {
          onProgress((imagesLoaded / FRAME_COUNT) * 100);
        }
        if (imagesLoaded === 1) {
          // Initialize canvas size and draw the first frame as soon as it loads
          resizeCanvas();
        }
      };
      images.push(img);
    }

    // GSAP ScrollTrigger to map scroll to frame index
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1, // Add scrub for smooth easing
      onUpdate: (self) => {
        // Calculate the target frame
        const targetFrame = Math.max(1, Math.min(FRAME_COUNT, Math.round(self.progress * (FRAME_COUNT - 1) + 1)));
        playhead.frame = targetFrame;
        
        // Use requestAnimationFrame for buttery smooth rendering
        requestAnimationFrame(() => renderFrame(playhead.frame));
      },
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      st.kill();
    };
  }, []);

  return (
    <div className="absolute inset-0 z-0">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
          style={{
            // Add a subtle contrast and saturation boost to improve perceived quality
            filter: "contrast(1.08) saturate(1.1)",
          }}
        />
      </div>
    </div>
  );
}
