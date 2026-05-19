'use client';

import { motion } from 'framer-motion';
import { useLenis } from 'lenis/react';

export default function Gallery() {
  const lenis = useLenis();

  const handleScrollToTop = () => {
    if (lenis) {
      // Smooth scroll back to the top of the page (offset 0)
      lenis.scrollTo(0, { duration: 2.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-32 w-full bg-[#050505] relative z-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold tracking-tighter mb-16"
        >
          EXPERIENCE THE FUTURE
        </motion.h2>

        <div className="flex flex-col items-center justify-center space-y-12">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleScrollToTop}
            className="group relative px-12 py-5 bg-white text-black font-semibold text-lg tracking-widest uppercase rounded-full overflow-hidden"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            Reserve Now
          </motion.button>
          
          <p className="text-sm text-gray-500 uppercase tracking-widest">
            Deliveries begin Q4 2026
          </p>
        </div>
      </div>
    </section>
  );
}
