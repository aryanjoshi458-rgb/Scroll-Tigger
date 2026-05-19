'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ControllerShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const faceplateRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const pcbRef = useRef<HTMLDivElement>(null);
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
        // Step 1: Rotate the controller into 3D view
        .to(wrapperRef.current, {
          rotateX: 45,
          rotateY: -25,
          rotateZ: 15,
          duration: 1,
          ease: 'none',
        })
        // Step 2: Explode the layers
        .to(faceplateRef.current, {
          z: 160,
          opacity: 0.85,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(controlsRef.current, {
          z: 100,
          opacity: 0.95,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(pcbRef.current, {
          z: 30,
          opacity: 0.95,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(baseRef.current, {
          z: -80,
          duration: 1.5,
          ease: 'none',
        }, '<')
        // Step 3: Neon Green RGB surge
        .to(containerRef.current, {
          backgroundColor: '#051205', // deep dark green shift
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
              rgba(34, 197, 94, 0.12),
              transparent 80%
            )
          `
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none opacity-40" />

      {/* Title / Description */}
      <div className="absolute top-20 left-12 z-20 max-w-sm">
        <span className="text-xs uppercase tracking-[0.3em] text-green-500 font-semibold">Pro Controller</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">CYBER PAD</h2>
        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
          Scroll to deconstruct the esports gamepad. Witness the responsive faceplate, magnetic thumbsticks, tactile microswitch buttons, and dual-rumble PCB.
        </p>
      </div>

      {/* 3D Controller Wrapper */}
      <div
        ref={wrapperRef}
        className="w-[360px] h-[280px] relative flex items-center justify-center translate-y-12"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' }}
      >
        <div
          ref={tiltRef}
          className="w-full h-full relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Layer 1: Casing Faceplate (Top) */}
          <div
            ref={faceplateRef}
            className="absolute inset-0 p-4 z-35"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            {/* Shell contours of a gamepad */}
            <div className="w-full h-full bg-zinc-900/60 border border-white/10 rounded-[40px/60px] relative shadow-2xl overflow-hidden backdrop-blur-[2px]">
              {/* Ergonomic handle highlights */}
              <div className="absolute left-0 top-0 bottom-0 w-[20%] bg-zinc-800/40 rounded-l-[40px]" />
              <div className="absolute right-0 top-0 bottom-0 w-[20%] bg-zinc-800/40 rounded-r-[40px]" />
              
              {/* Cutouts visual indicators */}
              <div className="absolute left-[22%] top-[30%] w-14 h-14 rounded-full border border-dashed border-zinc-700/60" />
              <div className="absolute right-[32%] bottom-[20%] w-14 h-14 rounded-full border border-dashed border-zinc-700/60" />
              
              {/* Center Menu/AURA branding */}
              <div className="absolute left-1/2 top-8 -translate-x-1/2 w-10 h-10 rounded-full border border-green-500/40 flex items-center justify-center shadow-[0_0_10px_rgba(34,197,94,0.3)] bg-zinc-950">
                <div className="w-3.5 h-3.5 bg-green-500 rounded-full animate-pulse" />
              </div>
            </div>
          </div>

          {/* Layer 2: Analog Joysticks, ABXY Buttons, D-Pad (Controls) */}
          <div
            ref={controlsRef}
            className="absolute inset-0 p-4 z-30 opacity-0"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            <div className="w-full h-full relative" style={{ transformStyle: 'preserve-3d' }}>
              {/* Left Thumbstick */}
              <div 
                className="absolute left-[22%] top-[30%] w-14 h-14 rounded-full bg-zinc-800 border-2 border-zinc-700 shadow-xl flex items-center justify-center"
                style={{ transform: 'translateZ(20px)' }}
              >
                <div className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-zinc-500" />
                </div>
              </div>

              {/* Right Thumbstick */}
              <div 
                className="absolute right-[32%] bottom-[20%] w-14 h-14 rounded-full bg-zinc-800 border-2 border-zinc-700 shadow-xl flex items-center justify-center"
                style={{ transform: 'translateZ(20px)' }}
              >
                <div className="w-8 h-8 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-zinc-500" />
                </div>
              </div>

              {/* D-Pad (Left side bottom) */}
              <div 
                className="absolute left-[24%] bottom-[20%] w-12 h-12 flex justify-center items-center"
                style={{ transform: 'translateZ(15px)' }}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  <div className="absolute w-full h-4 bg-zinc-800 border-x border-zinc-600 rounded-sm" />
                  <div className="absolute h-full w-4 bg-zinc-800 border-y border-zinc-600 rounded-sm" />
                  <div className="absolute w-3 h-3 bg-zinc-950 rounded-full border border-zinc-700" />
                </div>
              </div>

              {/* Action Buttons ABXY (Right side top) */}
              <div 
                className="absolute right-[22%] top-[25%] w-16 h-16 grid grid-cols-2 gap-2"
                style={{ transform: 'translateZ(15px)' }}
              >
                {['Y', 'X', 'B', 'A'].map((btn) => (
                  <div 
                    key={btn} 
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border font-mono shadow-md
                      ${btn === 'A' ? 'bg-green-500/80 border-green-400 text-white' : ''}
                      ${btn === 'B' ? 'bg-red-500/80 border-red-400 text-white' : ''}
                      ${btn === 'X' ? 'bg-blue-500/80 border-blue-400 text-white' : ''}
                      ${btn === 'Y' ? 'bg-yellow-500/80 border-yellow-400 text-white' : ''}
                    `}
                  >
                    {btn}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Layer 3: Motherboard PCB and Dual Rumble Motors */}
          <div
            ref={pcbRef}
            className="absolute inset-4 z-20 opacity-0"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            {/* Green gaming PCB */}
            <div className="w-full h-full bg-green-950/80 border border-green-500/40 rounded-[35px/55px] p-6 flex justify-between items-center relative shadow-[0_0_20px_rgba(34,197,94,0.2)]">
              {/* Circuit board tracers */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#14532d_1px,transparent_1px),linear-gradient(to_bottom,#14532d_1px,transparent_1px)] [background-size:10px_10px] opacity-40 rounded-[35px/55px]" />
              
              {/* Dual Haptic Rumble Motors on the handles */}
              <div className="w-10 h-16 bg-zinc-800 border border-zinc-600 rounded flex flex-col justify-center items-center p-1">
                <span className="text-[6px] text-zinc-500 font-mono mb-2">MOTOR_L</span>
                {/* Heavy weight metal segment */}
                <div className="w-6 h-6 rounded-full border-4 border-dashed border-zinc-400 animate-spin" style={{ animationDuration: '0.4s' }} />
              </div>

              {/* Core Chipset */}
              <div className="w-10 h-10 bg-zinc-900 border border-zinc-700 rounded-md flex items-center justify-center">
                <span className="text-[6px] font-mono text-green-400">MCU-500</span>
              </div>

              <div className="w-10 h-16 bg-zinc-800 border border-zinc-600 rounded flex flex-col justify-center items-center p-1">
                <span className="text-[6px] text-zinc-500 font-mono mb-2">MOTOR_R</span>
                {/* Light weight metal segment */}
                <div className="w-6 h-6 rounded-full border-4 border-dashed border-zinc-400 animate-spin" style={{ animationDuration: '0.2s' }} />
              </div>
            </div>
          </div>

          {/* Layer 4: Base / Grips Chassis (Bottom) */}
          <div
            ref={baseRef}
            className="absolute inset-0 p-2"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            {/* Matte black base shell with textured handles */}
            <div className="w-full h-full bg-zinc-950 rounded-[40px/60px] border-2 border-zinc-800 flex flex-col justify-between p-6 relative">
              {/* RGB Side light stripes */}
              <div className="absolute -left-1 top-[20%] bottom-[20%] w-1 bg-green-500/80 blur-[4px] rounded-l" />
              <div className="absolute -right-1 top-[20%] bottom-[20%] w-1 bg-green-500/80 blur-[4px] rounded-r" />

              {/* Rear trigger buttons mounts */}
              <div className="flex justify-between -mt-6 px-4">
                <div className="w-14 h-4 bg-zinc-900 border border-zinc-700 rounded-t" />
                <div className="w-14 h-4 bg-zinc-900 border border-zinc-700 rounded-t" />
              </div>

              {/* Textured Grip Patterns */}
              <div className="flex justify-between items-end mt-auto">
                <div className="w-12 h-20 border border-zinc-800 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:4px_4px] rounded-bl-[30px]" />
                <div className="w-12 h-20 border border-zinc-800 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:4px_4px] rounded-br-[30px]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Overlay */}
      <div className="absolute bottom-16 right-12 z-20 flex gap-12 text-left">
        <div>
          <span className="text-xs text-green-400 font-mono block">POLLING RATE</span>
          <span className="text-lg font-bold text-white block mt-1">1000 Hz Wired</span>
        </div>
        <div>
          <span className="text-xs text-purple-400 font-mono block">SWITCH LIFE</span>
          <span className="text-lg font-bold text-white block mt-1">5M Clicks</span>
        </div>
        <div>
          <span className="text-xs text-cyan-400 font-mono block">BATTERY</span>
          <span className="text-lg font-bold text-white block mt-1">40 Hours</span>
        </div>
      </div>
    </div>
  );
}
