'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function KeyboardShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const keycapsRef = useRef<HTMLDivElement>(null);
  const pcbRef = useRef<HTMLDivElement>(null);
  const chassisRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !wrapperRef.current) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%',
          pin: true,
          scrub: 1,
        },
      });

      // 3D Explode and Rotate animation
      timeline
        // Step 1: Rotate the keyboard into 3D view
        .to(wrapperRef.current, {
          rotateX: 45,
          rotateY: -15,
          rotateZ: 10,
          duration: 1,
          ease: 'none',
        })
        // Step 2: Explode the layers
        .to(keycapsRef.current, {
          z: 150,
          opacity: 0.9,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(pcbRef.current, {
          z: 50,
          opacity: 0.9,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(chassisRef.current, {
          z: -100,
          duration: 1.5,
          ease: 'none',
        }, '<')
        // Step 3: Highlight keys and RGB glow
        .to(containerRef.current, {
          backgroundColor: '#0a0512', // subtle purple/neon shift
          duration: 1,
          ease: 'none',
        });
    }, containerRef);

    const handleMouseMove = (e: MouseEvent) => {
      if (!tiltRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(tiltRef.current, {
        rotateY: x * 15, // micro tilt on mouse move
        rotateX: -y * 15,
        duration: 0.8,
        ease: 'power2.out',
      });

      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      containerRef.current.style.setProperty('--mouse-x', `${mouseX}px`);
      containerRef.current.style.setProperty('--mouse-y', `${mouseY}px`);
    };

    const container = containerRef.current;
    container.addEventListener('mousemove', handleMouseMove);

    ScrollTrigger.sort();
    ScrollTrigger.refresh();

    const timer = setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
      ctx.revert();
    };
  }, []);

  // Keyboard keys setup (representing a 60% mechanical keyboard)
  const rows = [
    ['Esc', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'Back'],
    ['Tab', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['Caps', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'Enter'],
    ['Shift', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'Shift'],
    ['Ctrl', 'Win', 'Alt', 'Space', 'Alt', 'Fn', 'Ctrl']
  ];

  return (
    <div
      ref={containerRef}
      className="h-screen w-full bg-black relative flex flex-col items-center justify-center overflow-hidden border-t border-white/5"
      style={{ perspective: '1200px' }}
    >
      {/* Tech Grid Background to ground the 3D model */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `
            radial-gradient(
              circle 400px at var(--mouse-x, 50%) var(--mouse-y, 50%),
              rgba(147, 51, 234, 0.15),
              transparent 80%
            )
          `
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none opacity-40" />
      {/* Title / Description */}
      <div className="absolute top-20 left-12 z-20 max-w-md">
        <span className="text-xs uppercase tracking-[0.3em] text-purple-500 font-semibold">Engineering Detail</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">CYBER BOARD</h2>
        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
          Scroll to deconstruct the mechanical keyboard. Witness the custom gasket mount, the hot-swappable PCB, and double-shot PBT keycaps.
        </p>
      </div>

      {/* 3D Keyboard Wrapper */}
      <div
        ref={wrapperRef}
        className="w-[85%] max-w-4xl h-[400px] relative flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' }}
      >
        <div
          ref={tiltRef}
          className="w-full h-full relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
        {/* Layer 1: Keycaps (Top) */}
        <div
          ref={keycapsRef}
          className="absolute inset-0 p-6 bg-transparent rounded-2xl flex flex-col justify-between"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'translateZ(0px)',
            transition: 'box-shadow 0.3s ease',
          }}
        >
          <div className="flex flex-col gap-2 w-full h-full bg-zinc-900/40 backdrop-blur-sm p-4 rounded-xl border border-white/10 shadow-2xl">
            {rows.map((row, rIdx) => (
              <div key={rIdx} className="flex gap-2 w-full flex-grow">
                {row.map((key, kIdx) => {
                  let flexGrow = '1';
                  let bgColor = 'bg-zinc-800 text-zinc-300';
                  if (key === 'Space') {
                    flexGrow = '8';
                    bgColor = 'bg-purple-600 text-white';
                  } else if (['Enter', 'Shift', 'Back', 'Caps', 'Tab'].includes(key)) {
                    flexGrow = '2';
                    bgColor = 'bg-zinc-700 text-zinc-200';
                  } else if (['W', 'A', 'S', 'D'].includes(key)) {
                    bgColor = 'bg-cyan-500 text-white font-bold shadow-[0_0_10px_rgba(6,182,212,0.5)]';
                  }

                  return (
                    <div
                      key={kIdx}
                      className={`flex items-center justify-center text-[10px] md:text-xs font-mono rounded border-b-2 border-black/40 shadow-md ${bgColor}`}
                      style={{ flexGrow, minWidth: '20px' }}
                    >
                      {key}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Layer 2: Switches & PCB (Middle) */}
        <div
          ref={pcbRef}
          className="absolute inset-0 p-6 bg-transparent opacity-0"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'translateZ(0px)',
          }}
        >
          <div className="w-full h-full bg-emerald-950/80 p-4 rounded-xl border-2 border-emerald-500/30 flex flex-col justify-between shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            {/* PCB Circuits Simulation */}
            <div className="absolute inset-0 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px] opacity-20 rounded-xl" />
            <div className="flex flex-col gap-2 w-full h-full relative z-10">
              {rows.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-2 w-full flex-grow">
                  {row.map((_, kIdx) => (
                    <div
                      key={kIdx}
                      className="flex-grow rounded border border-emerald-500/20 bg-emerald-900/50 flex items-center justify-center relative overflow-hidden"
                      style={{ flexGrow: row[kIdx] === 'Space' ? '8' : ['Enter', 'Shift', 'Back', 'Caps', 'Tab'].includes(row[kIdx]) ? '2' : '1' }}
                    >
                      {/* LED light simulation */}
                      <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Layer 3: Chassis/Base (Bottom) */}
        <div
          ref={chassisRef}
          className="absolute inset-0 p-4"
          style={{
            transformStyle: 'preserve-3d',
            transform: 'translateZ(0px)',
          }}
        >
          <div className="w-full h-full bg-zinc-950 rounded-2xl border-2 border-zinc-800 shadow-[0_0_40px_rgba(147,51,234,0.3)] relative flex flex-col justify-between p-4">
            {/* RGB Side Glows */}
            <div className="absolute -left-2 top-10 bottom-10 w-1 bg-cyan-500 blur-[8px]" />
            <div className="absolute -right-2 top-10 bottom-10 w-1 bg-purple-500 blur-[8px]" />
            
            <div className="w-full h-full border border-zinc-800 rounded-lg flex items-center justify-center">
              <span className="text-zinc-700 font-mono text-xs uppercase tracking-widest">ALUMINUM CASE V1.0</span>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Features Overlay */}
      <div className="absolute bottom-16 right-12 z-20 flex gap-12 text-left">
        <div>
          <span className="text-xs text-purple-400 font-mono block">CONNECTIVITY</span>
          <span className="text-lg font-bold text-white block mt-1">Tri-Mode Wireless</span>
        </div>
        <div>
          <span className="text-xs text-cyan-400 font-mono block">MOUNTING</span>
          <span className="text-lg font-bold text-white block mt-1">Gasket Mounted</span>
        </div>
        <div>
          <span className="text-xs text-emerald-400 font-mono block">SWITCHES</span>
          <span className="text-lg font-bold text-white block mt-1">Hot-Swappable</span>
        </div>
      </div>
    </div>
  );
}
