'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function MouseShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const pcbRef = useRef<HTMLDivElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);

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

      // 3D Explode & Rotate animation
      timeline
        // Step 1: Rotate the mouse into 3D view
        .to(wrapperRef.current, {
          rotateX: 55,
          rotateY: 20,
          rotateZ: -15,
          duration: 1,
          ease: 'none',
        })
        // Step 2: Explode the layers
        .to(shellRef.current, {
          z: 180,
          opacity: 0.9,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(wheelRef.current, {
          z: 100,
          opacity: 0.9,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(pcbRef.current, {
          z: 30,
          opacity: 0.9,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(baseRef.current, {
          z: -80,
          duration: 1.5,
          ease: 'none',
        }, '<')
        // Step 3: Neon RGB flare
        .to(containerRef.current, {
          backgroundColor: '#050c12', // dark cyan/neon shift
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
              rgba(6, 182, 212, 0.15),
              transparent 80%
            )
          `
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none opacity-40" />
      {/* Title / Description */}
      <div className="absolute top-20 left-12 z-20 max-w-sm">
        <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-semibold">Precision Gear</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">CYBER MOUSE</h2>
        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
          Scroll to dismantle the ultra-lightweight gaming mouse. Inspect the carbon outer shell, optical scroll wheel, and high-performance sensor PCB.
        </p>
      </div>

      {/* 3D Mouse Wrapper */}
      <div
        ref={wrapperRef}
        className="w-[280px] h-[480px] relative flex items-center justify-center translate-y-10"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' }}
      >
        <div
          ref={tiltRef}
          className="w-full h-full relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
        {/* Layer 1: Top Shell (Honeycomb/Carbon Cover) */}
        <div
          ref={shellRef}
          className="absolute inset-0 p-4"
          style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
        >
          {/* Main Mouse Shell Shape */}
          <div className="w-full h-full bg-zinc-900 border border-white/10 rounded-[120px/200px] flex flex-col items-center relative overflow-hidden shadow-2xl">
            {/* Split Mouse Buttons */}
            <div className="w-full h-[45%] flex border-b border-zinc-800">
              <div className="w-1/2 h-full border-r border-zinc-800/40 relative flex justify-end items-end p-4">
                <div className="w-1.5 h-6 bg-cyan-400/20 rounded-full blur-[2px]" />
              </div>
              <div className="w-1/2 h-full relative flex justify-start items-end p-4">
                <div className="w-1.5 h-6 bg-cyan-400/20 rounded-full blur-[2px]" />
              </div>
            </div>
            
            {/* Honeycomb pattern cutout representation */}
            <div className="w-[80%] h-[40%] mt-8 opacity-20 grid grid-cols-6 gap-1 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:10px_10px]" />

            {/* Glowing RGB Logo */}
            <div className="absolute bottom-16 w-8 h-8 rounded-full border border-cyan-500/50 flex items-center justify-center animate-pulse shadow-[0_0_15px_rgba(34,211,238,0.4)]">
              <div className="w-3 h-3 bg-cyan-400 rounded-full" />
            </div>
          </div>
        </div>

        {/* Layer 2: Optical Scroll Wheel */}
        <div
          ref={wheelRef}
          className="absolute top-[15%] w-8 h-20 opacity-0 flex justify-center z-10"
          style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
        >
          {/* Scroll Wheel 3D Cylinder */}
          <div className="w-6 h-16 bg-cyan-500 rounded-lg border-2 border-zinc-800 shadow-[0_0_15px_rgba(6,182,212,0.8)] relative flex flex-col justify-between items-center py-2">
            {/* Rubber Grip Ribs */}
            <div className="w-full h-1 bg-zinc-950" />
            <div className="w-full h-1 bg-zinc-950" />
            <div className="w-full h-1 bg-zinc-950" />
            <div className="w-full h-1 bg-zinc-950" />
          </div>
        </div>

        {/* Layer 3: PCB (Sensor and Switches) */}
        <div
          ref={pcbRef}
          className="absolute inset-4 opacity-0"
          style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
        >
          <div className="w-full h-full bg-cyan-950/80 rounded-[100px/180px] border border-cyan-500/40 p-6 flex flex-col items-center justify-between shadow-[0_0_25px_rgba(6,182,212,0.2)]">
            {/* PCB Circuit Grids */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#083344_1px,transparent_1px),linear-gradient(to_bottom,#083344_1px,transparent_1px)] [background-size:14px_14px] opacity-35 rounded-[100px/180px]" />
            
            <div className="w-full h-full relative z-10 flex flex-col items-center justify-between">
              {/* Left/Right microswitches */}
              <div className="flex justify-between w-[70%] mt-4">
                <div className="w-4 h-8 bg-zinc-800 border border-zinc-600 rounded flex flex-col items-center justify-start pt-1">
                  <div className="w-2 h-1 bg-red-500 rounded-sm" />
                </div>
                <div className="w-4 h-8 bg-zinc-800 border border-zinc-600 rounded flex flex-col items-center justify-start pt-1">
                  <div className="w-2 h-1 bg-red-500 rounded-sm" />
                </div>
              </div>

              {/* Optical Sensor Center */}
              <div className="w-8 h-8 bg-zinc-950 border border-cyan-500/60 rounded-full flex items-center justify-center">
                <div className="w-2.5 h-2.5 bg-red-600 rounded-full animate-ping" />
              </div>

              {/* Capacitor cylinders */}
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-5 bg-zinc-700 rounded-t" />
                <div className="w-3 h-5 bg-zinc-700 rounded-t" />
              </div>
            </div>
          </div>
        </div>

        {/* Layer 4: Base Chassis */}
        <div
          ref={baseRef}
          className="absolute inset-0 p-2"
          style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
        >
          <div className="w-full h-full bg-zinc-950 rounded-[120px/200px] border-2 border-zinc-800 flex flex-col justify-between items-center p-8 relative">
            {/* RGB Bottom Rim Light */}
            <div className="absolute inset-1 rounded-[115px/195px] border border-cyan-500/20 blur-[6px]" />
            
            {/* Teflon Glides (Skates) */}
            <div className="w-20 h-4 bg-zinc-800 rounded-full" />
            
            {/* Weight Tuning Cavity */}
            <div className="w-16 h-16 border-2 border-zinc-800 rounded-full flex items-center justify-center">
              <span className="text-[9px] text-zinc-700 font-mono">WEIGHTS</span>
            </div>

            <div className="w-24 h-5 bg-zinc-800 rounded-full" />
          </div>
        </div>
        </div>
      </div>

      {/* Features Overlay */}
      <div className="absolute bottom-16 right-12 z-20 flex gap-12 text-left">
        <div>
          <span className="text-xs text-cyan-400 font-mono block">WEIGHT</span>
          <span className="text-lg font-bold text-white block mt-1">54 Grams</span>
        </div>
        <div>
          <span className="text-xs text-purple-400 font-mono block">POLLING RATE</span>
          <span className="text-lg font-bold text-white block mt-1">8000 Hz</span>
        </div>
        <div>
          <span className="text-xs text-emerald-400 font-mono block">SENSOR</span>
          <span className="text-lg font-bold text-white block mt-1">30,000 DPI</span>
        </div>
      </div>
    </div>
  );
}
