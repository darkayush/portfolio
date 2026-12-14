import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const LoadingScreen: React.FC = () => {
  const [lines, setLines] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  const terminalSequence = [
    "> npx initialize-developer-portfolio --user ayush",
    "> loading core systems & libraries...",
    "> mounting full stack engines...",
    "> establishing SSL & AES-256 encryption...",
    "> system status: SECURE. READY.",
  ];

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < terminalSequence.length) {
        setLines(prev => [...prev, terminalSequence[index]]);
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsDone(true);
        }, 600); // Short pause before fade out
      }
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed inset-0 z-[9999] bg-[#0C0C0C] flex flex-col justify-center items-center font-mono p-6 select-none"
        >
          <div className="w-full max-w-md flex flex-col gap-2.5 text-left border border-white/10 rounded-xl p-5 bg-black/70 backdrop-blur-xl">
            {/* Terminal Top Window Dots */}
            <div className="flex gap-1.5 mb-2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>

            {/* Print lines */}
            <div className="flex flex-col gap-1 min-h-[120px]">
              {lines.map((line, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.12 }}
                  className={`text-xs sm:text-sm ${
                    idx === terminalSequence.length - 1
                      ? 'text-[#10B981] font-bold'
                      : idx === 0
                      ? 'text-[#BBCCD7] opacity-80'
                      : 'text-[#D7E2EA] opacity-90'
                  }`}
                >
                  {line}
                </motion.div>
              ))}
            </div>

            {/* Block flashing cursor */}
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-2.5 h-4 bg-purple-500 mt-1 self-start"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default LoadingScreen;
