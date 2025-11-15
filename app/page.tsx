"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ScriptSegment {
  text: string;
  duration: number;
  broll: string;
  visualType: 'clocks' | 'ai-dashboard' | 'tools-flash' | 'default';
}

const scriptSegments: ScriptSegment[] = [
  {
    text: "People are saving HOURS every week using new free AI tools…",
    duration: 4500,
    broll: "Showing time-saving visuals",
    visualType: 'clocks'
  },
  {
    text: "but most people still don't know they exist.",
    duration: 3000,
    broll: "Transition to tech visuals",
    visualType: 'default'
  },
  {
    text: "Today, I'll show you 5 powerful AI tools that can boost your productivity instantly —",
    duration: 5000,
    broll: "Displaying AI dashboards",
    visualType: 'ai-dashboard'
  },
  {
    text: "and every one of them is completely free.",
    duration: 3500,
    broll: "Dynamic tool showcase",
    visualType: 'tools-flash'
  }
];

export default function Home() {
  const [currentSegment, setCurrentSegment] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isPlaying || currentSegment >= scriptSegments.length) return;

    const timer = setTimeout(() => {
      if (currentSegment < scriptSegments.length - 1) {
        setCurrentSegment(currentSegment + 1);
      } else {
        setIsPlaying(false);
      }
    }, scriptSegments[currentSegment].duration);

    return () => clearTimeout(timer);
  }, [currentSegment, isPlaying]);

  const startPresentation = () => {
    setCurrentSegment(0);
    setIsPlaying(true);
  };

  const resetPresentation = () => {
    setCurrentSegment(0);
    setIsPlaying(false);
  };

  const getParticlePositions = () => {
    if (!mounted) return [];
    return [...Array(20)].map(() => ({
      x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1920),
      y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 1080),
    }));
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 opacity-50" />

      {/* Animated Background Particles */}
      {mounted && (
        <div className="absolute inset-0">
          {getParticlePositions().map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full"
              initial={{ x: pos.x, y: pos.y }}
              animate={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        {/* Avatar Section */}
        <motion.div
          className="mb-12"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <motion.div
              className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center"
              animate={isPlaying ? {
                boxShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.5)",
                  "0 0 60px rgba(168, 85, 247, 0.8)",
                  "0 0 20px rgba(59, 130, 246, 0.5)",
                ],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <motion.div
                className="w-36 h-36 rounded-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center"
                animate={isPlaying ? {
                  scale: [1, 1.05, 1],
                } : {}}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <svg className="w-20 h-20 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* B-Roll Visual Area */}
        <div className="w-full max-w-4xl h-64 mb-8 relative">
          <AnimatePresence mode="wait">
            {isPlaying && (
              <motion.div
                key={currentSegment}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {scriptSegments[currentSegment].visualType === 'clocks' && (
                  <div className="grid grid-cols-3 gap-8">
                    {[...Array(3)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-24 h-24 rounded-full border-4 border-blue-400 relative"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                      >
                        <div className="absolute inset-0 flex items-center justify-center">
                          <motion.div
                            className="w-1 h-8 bg-blue-400 origin-bottom"
                            style={{ position: 'absolute', bottom: '50%' }}
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                          />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {scriptSegments[currentSegment].visualType === 'ai-dashboard' && (
                  <div className="grid grid-cols-2 gap-6 w-full">
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 p-6 rounded-lg border border-blue-500/50 backdrop-blur"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.2 }}
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
                          <div className="h-2 bg-blue-400/50 rounded flex-1" />
                        </div>
                        <div className="space-y-2">
                          <div className="h-2 bg-purple-400/30 rounded w-3/4" />
                          <div className="h-2 bg-purple-400/30 rounded w-1/2" />
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {scriptSegments[currentSegment].visualType === 'tools-flash' && (
                  <div className="flex gap-8 items-center">
                    {[1, 2, 3, 4, 5].map((num) => (
                      <motion.div
                        key={num}
                        className="relative"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: num * 0.15 }}
                      >
                        <motion.div
                          className="w-20 h-20 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-4xl font-bold text-white"
                          animate={{ y: [0, -10, 0] }}
                          transition={{ duration: 1, repeat: Infinity, delay: num * 0.1 }}
                        >
                          {num}
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {scriptSegments[currentSegment].visualType === 'default' && (
                  <div className="flex items-center justify-center">
                    <motion.div
                      className="w-full h-full flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <div className="grid grid-cols-4 gap-4">
                        {[...Array(12)].map((_, i) => (
                          <motion.div
                            key={i}
                            className="w-12 h-12 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded"
                            animate={{
                              opacity: [0.3, 1, 0.3],
                              scale: [1, 1.1, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: i * 0.1,
                            }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Script Text Display */}
        <div className="w-full max-w-4xl min-h-32 mb-8">
          <AnimatePresence mode="wait">
            {isPlaying && (
              <motion.div
                key={currentSegment}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                <p className="text-3xl md:text-4xl font-bold text-white leading-relaxed">
                  {scriptSegments[currentSegment].text}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex gap-4">
          {!isPlaying && currentSegment === 0 && (
            <motion.button
              onClick={startPresentation}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-full text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ▶ Start Presentation
            </motion.button>
          )}

          {(!isPlaying && currentSegment > 0) && (
            <motion.button
              onClick={resetPresentation}
              className="px-8 py-4 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-bold rounded-full text-lg hover:from-slate-700 hover:to-slate-800 transition-all shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ↻ Restart
            </motion.button>
          )}
        </div>

        {/* Progress Indicator */}
        {isPlaying && (
          <div className="mt-8 flex gap-2">
            {scriptSegments.map((_, i) => (
              <motion.div
                key={i}
                className={`h-2 rounded-full ${
                  i === currentSegment ? 'w-12 bg-blue-500' : 'w-8 bg-gray-600'
                }`}
                layoutId={`indicator-${i}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
