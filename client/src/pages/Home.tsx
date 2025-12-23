import { useRef } from 'react';
// @ts-ignore
import faceImage from '@assets/seudoafectivo_1766516158969.png';
import { InteractiveEye } from '@/components/InteractiveEye';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 sm:p-8 overflow-hidden relative">
      {/* Optional faint gradient for depth */}
      <div className="absolute inset-0 bg-radial-gradient from-white/5 to-transparent pointer-events-none opacity-50" />

      <main 
        ref={containerRef}
        className="relative w-full max-w-4xl mx-auto flex items-center justify-center select-none"
      >
        {/* Main Face Image */}
        <img 
          src={faceImage} 
          alt="Seudoafectivo" 
          className="w-full h-auto max-h-[85vh] object-contain relative z-10 pointer-events-none"
        />

        {/* 
          Eye Positioning 
          These coordinates need to be tuned based on the actual image provided.
          Assuming the image is roughly symmetrical and eyes are in the upper third.
          
          Based on the filename "seudoafectivo" and typical face proportions:
          Left Eye: ~35% X, ~40% Y
          Right Eye: ~65% X, ~40% Y
          
          Adjust these values if the eyes are in different spots on the specific image.
        */}
        
        {/* Left Eye (Viewer's Left) */}
        <InteractiveEye 
          containerRef={containerRef}
          eyePosition={{ x: 38, y: 35 }} 
          limitRadius={25}
          className="z-20"
        />

        {/* Right Eye (Viewer's Right) */}
        <InteractiveEye 
          containerRef={containerRef}
          eyePosition={{ x: 62, y: 35 }} 
          limitRadius={25}
          className="z-20"
        />
      </main>

      {/* Aesthetic Footer/Label */}
      <footer className="absolute bottom-8 left-0 right-0 text-center pointer-events-none">
        <p className="text-white/20 font-display text-sm tracking-[0.5em] uppercase">
          Seudoafectivo
        </p>
      </footer>
    </div>
  );
}
