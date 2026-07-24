import React, { useEffect, useState } from 'react';

export default function Cursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target;
      const isInteractive = target.closest('button, a, input, select, .interactive-card');
      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Dynamic Ambient Spotlight */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 spotlight"
        style={{
          '--x': `${position.x}px`,
          '--y': `${position.y}px`,
        }}
      />
      {/* Outer Glowing Ring */}
      <div 
        className={`pointer-events-none fixed z-50 rounded-full border border-gold-500/40 transition-transform duration-100 ease-out hidden md:block ${
          isHovered ? 'w-14 h-14 bg-gold-500/10 scale-125 border-gold-400' : 'w-8 h-8 scale-100'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) ${isHovered ? 'scale(1.4)' : 'scale(1)'}`
        }}
      />
      {/* Inner Precision Dot */}
      <div 
        className="pointer-events-none fixed z-50 w-2 h-2 bg-gold-400 rounded-full shadow-[0_0_10px_#D4AF37] hidden md:block"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: 'translate(-50%, -50%)'
        }}
      />
    </>
  );
}
