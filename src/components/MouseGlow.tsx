import React, { useState, useEffect } from 'react';

export const MouseGlow: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: -200, y: -200 });
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setOpacity(1); // Enable glow when mouse enters
    };

    const handleMouseLeave = () => {
      setOpacity(0); // Fade out when cursor leaves screen
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-700"
      style={{
        opacity,
        background: `radial-gradient(500px circle at ${mousePos.x}px ${mousePos.y}px, rgba(215, 226, 234, 0.08) 0%, rgba(182, 0, 168, 0.02) 40%, transparent 80%)`,
      }}
    />
  );
};
export default MouseGlow;
