import React from 'react';

export const BackgroundGrid: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <style>{`
        @keyframes scanLine {
          0% {
            transform: translateY(-20vh);
          }
          100% {
            transform: translateY(120vh);
          }
        }
      `}</style>
      
      {/* Tech Grid Lines Overlay */}
      <div className="absolute inset-0 grid-overlay opacity-40" />

      {/* Cyberpunk Scanline */}
      <div
        className="absolute left-0 w-full h-[30vh] bg-gradient-to-b from-transparent via-purple-500/5 to-transparent"
        style={{
          animation: 'scanLine 16s linear infinite',
          willChange: 'transform',
        }}
      />
    </div>
  );
};
export default BackgroundGrid;
