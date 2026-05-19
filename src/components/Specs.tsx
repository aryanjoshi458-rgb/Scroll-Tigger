'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

function Counter({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  
  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-8 border border-white/10 bg-white/5 backdrop-blur-md rounded-2xl">
      <div className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-500">
        {isInView ? (
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            {value}
          </motion.span>
        ) : (
          '0'
        )}
        <span className="text-2xl md:text-4xl text-gray-400 ml-1">{suffix}</span>
      </div>
      <p className="mt-4 text-sm md:text-base uppercase tracking-[0.2em] text-gray-400">{label}</p>
    </div>
  );
}

export default function Specs() {
  return (
    <section className="py-32 px-6 md:px-12 w-full bg-black relative z-10">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">ENGINEERED FOR EXCELLENCE</h2>
          <p className="mt-6 text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Every curve, every component, every line of code working in perfect harmony to deliver an unparalleled driving experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Counter value={2.1} suffix="s" label="0-100 km/h" />
          <Counter value={350} suffix="+" label="Top Speed (km/h)" />
          <Counter value={1020} label="Horsepower" />
          <Counter value={1400} suffix="Nm" label="Torque" />
        </div>
      </div>
    </section>
  );
}
