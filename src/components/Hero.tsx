'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black text-white">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="z-10 text-center"
      >
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter uppercase">
          AURA <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-300 to-gray-600">GT</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl text-gray-400 font-light tracking-wide">
          Speed Beyond Imagination.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs uppercase tracking-[0.3em] text-gray-500">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-500 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
