import ScrollScene from "@/components/ScrollScene";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#050505]">
      {/* 
        ScrollScene owns the 400vh scroll container and passes its ref
        to both CanvasSequence, StorySections, and Callouts.
      */}
      <ScrollScene />

      {/* Compact footer */}
      <section className="relative z-20 w-full bg-[#0A0A0C] py-8 border-t border-white/5 text-center flex flex-col items-center justify-center">
        <h3 className="text-xl font-light text-[#EDEDED] mb-2 tracking-wide">LUMINA KITCHENS</h3>
        <p className="text-[#EDEDED]/50 text-xs">© {new Date().getFullYear()} Lumina. All rights reserved.</p>
      </section>
    </main>
  );
}
