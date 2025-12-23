import { useRef } from 'react';
// @ts-ignore
import faceImage from '@assets/seudoafectivo_1766516158969.png';
import { InteractiveEye } from '@/components/InteractiveEye';

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 sm:p-8 overflow-hidden relative">
      {/* Optional faint gradient for depth */}
      <div className="absolute inset-0 bg-radial-gradient from-black/5 to-transparent pointer-events-none opacity-50" />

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
          Pupils positioned vertically centered, underneath the image
          Left Pupil: ~40% X, ~50% Y
          Right Pupil: ~60% X, ~50% Y
        */}
        
        {/* Left Pupil */}
        <InteractiveEye 
          containerRef={containerRef}
          eyePosition={{ x: 42, y: 50 }} 
          limitRadius={25}
          movementScale={0.5}
          verticalScale={0.67}
          className="z-0"
        />

        {/* Right Pupil */}
        <InteractiveEye 
          containerRef={containerRef}
          eyePosition={{ x: 58, y: 50 }} 
          limitRadius={25}
          movementScale={0.5}
          verticalScale={0.67}
          className="z-0"
        />
      </main>

      {/* Aesthetic Footer/Label */}
      <footer className="absolute bottom-8 left-0 right-0 text-center pointer-events-none">
        <p className="text-black/20 font-display text-sm tracking-[0.5em] uppercase">
          Seudoafectivo
        </p>
      </footer>
    </div>
  );
}
