import { useState, useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
// @ts-ignore - Importing assets directly as strings is valid in Vite but TS might complain without declarations
import eyeImage from '@assets/ojo_1766516163550.png';

interface InteractiveEyeProps {
  className?: string;
  containerRef: React.RefObject<HTMLDivElement>;
  eyePosition: { x: number; y: number }; // Percentage relative to face
  limitRadius: number; // Max movement radius in pixels (approximate)
  movementScale?: number; // Scale factor for actual movement (default 1)
  verticalScale?: number; // Scale factor for vertical movement specifically (default 1)
}

export function InteractiveEye({ className, containerRef, eyePosition, limitRadius, movementScale = 1, verticalScale = 1 }: InteractiveEyeProps) {
  // Generate stable random variation for this eye instance
  const randomOffsetRef = useRef(Math.random() * 2 * Math.PI);
  
  // Use springs for smooth movement with slight variations
  const x = useSpring(0, { stiffness: 100, damping: 20, mass: 0.5 });
  const y = useSpring(0, { stiffness: 100, damping: 20, mass: 0.5 });
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      
      // Calculate the absolute position of the eye center on the screen
      const eyeCenterX = rect.left + (rect.width * (eyePosition.x / 100));
      const eyeCenterY = rect.top + (rect.height * (eyePosition.y / 100));

      // Calculate vector from eye center to mouse
      const dx = e.clientX - eyeCenterX;
      const dy = e.clientY - eyeCenterY;
      
      // Calculate distance
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Scale the movement. 
      // We want the pupil to move towards the mouse but stay within the socket.
      // We normalize the vector and multiply by the limit radius, or the distance if it's smaller.
      
      const maxDist = limitRadius * (rect.width / 500); // Scale radius based on face size
      
      // Calculate angle
      const angle = Math.atan2(dy, dx);
      
      // Calculate displacement, capped at maxDist
      // We use a non-linear falloff (Math.min) so it follows closely then stops
      const moveDist = Math.min(distance, maxDist);
      
      // Add smooth randomized speed variation using time-based noise
      const speedVariation = 0.85 + 0.15 * Math.sin(Date.now() * 0.002 + randomOffsetRef.current);
      
      const moveX = Math.cos(angle) * moveDist * movementScale * speedVariation;
      const moveY = Math.sin(angle) * moveDist * movementScale * verticalScale * speedVariation;

      x.set(moveX);
      y.set(moveY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [containerRef, eyePosition, limitRadius, x, y]);

  return (
    <div 
      className={`absolute w-[3.2%] aspect-square flex items-center justify-center pointer-events-none ${className}`}
      style={{
        left: `${eyePosition.x}%`,
        top: `${eyePosition.y}%`,
        transform: 'translate(-50%, -50%)' // Center the container on the coordinate
      }}
    >
      <motion.img 
        src={eyeImage} 
        alt="Pupil" 
        className="w-full h-full object-contain"
        style={{ x, y }}
      />
    </div>
  );
}
