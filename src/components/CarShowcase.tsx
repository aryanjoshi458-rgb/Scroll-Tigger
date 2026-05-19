'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CarShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  
  // Car components refs
  const bodyRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const spoilerRef = useRef<HTMLDivElement>(null);
  const wheelFLRef = useRef<HTMLDivElement>(null);
  const wheelFRRef = useRef<HTMLDivElement>(null);
  const wheelRLRef = useRef<HTMLDivElement>(null);
  const wheelRRRef = useRef<HTMLDivElement>(null);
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

      // 3D Car Rotation and Explode animation
      timeline
        // Step 1: Rotate the car to show different angles
        .to(wrapperRef.current, {
          rotateX: 40,
          rotateY: 45, // Rotate to show side profile and top
          rotateZ: -10,
          duration: 1,
          ease: 'none',
        })
        // Step 2: Explode/Deconstruct the car parts
        .to(bodyRef.current, {
          z: 140,
          y: -30,
          opacity: 0.9,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(leftDoorRef.current, {
          rotateX: -60, // Scissor door opening upwards/outwards
          y: -40,
          x: -40,
          z: 60,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(rightDoorRef.current, {
          rotateX: 60,
          y: -40,
          x: 40,
          z: 60,
          duration: 1.5,
          ease: 'none',
        }, '<')
        .to(spoilerRef.current, {
          z: 80,
          y: -20,
          rotateX: -15,
          duration: 1.5,
          ease: 'none',
        }, '<')
        // Wheels pop outwards
        .to(wheelFLRef.current, { x: -50, duration: 1.5, ease: 'none' }, '<')
        .to(wheelFRRef.current, { x: 50, duration: 1.5, ease: 'none' }, '<')
        .to(wheelRLRef.current, { x: -50, duration: 1.5, ease: 'none' }, '<')
        .to(wheelRRRef.current, { x: 50, duration: 1.5, ease: 'none' }, '<')
        // Chassis shifts slightly down
        .to(chassisRef.current, {
          z: -60,
          duration: 1.5,
          ease: 'none',
        }, '<')
        // Step 3: Amber lighting surge
        .to(containerRef.current, {
          backgroundColor: '#120c05', // Deep gold/amber shift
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
        rotateY: x * 20, // slightly more dramatic micro-tilt for the car
        rotateX: -y * 20,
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
      {/* Tech Grid Background with Amber highlight */}
      <div 
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `
            radial-gradient(
              circle 450px at var(--mouse-x, 50%) var(--mouse-y, 50%),
              rgba(245, 158, 11, 0.12),
              transparent 80%
            )
          `
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:40px_40px] pointer-events-none opacity-40" />

      {/* Title / Description */}
      <div className="absolute top-20 left-12 z-20 max-w-sm">
        <span className="text-xs uppercase tracking-[0.3em] text-amber-500 font-semibold">Hypercar DNA</span>
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mt-2">CYBER COUPE</h2>
        <p className="text-gray-400 mt-4 text-sm leading-relaxed">
          Scroll to deconstruct the electric hypercar. Examine the active aerodynamic spoiler, scissor doors, carbon fiber body shell, and tri-motor electric chassis.
        </p>
      </div>

      {/* 3D Car Wrapper */}
      <div
        ref={wrapperRef}
        className="w-[420px] h-[200px] relative flex items-center justify-center translate-y-12"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' }}
      >
        <div
          ref={tiltRef}
          className="w-full h-full relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Layer 1: Body Carbon Shell (Top) */}
          <div
            ref={bodyRef}
            className="absolute inset-0 z-30"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            {/* Sleek sports car body hood and cabin shell */}
            <div className="w-full h-full bg-zinc-900 border border-white/10 rounded-[60px_60px_20px_20px] relative shadow-2xl flex flex-col justify-between overflow-hidden">
              {/* Windshield */}
              <div className="absolute top-[25%] left-8 right-8 h-[25%] bg-black/80 border border-zinc-800 rounded-[10px_10px_0_0] flex items-center justify-center">
                <span className="text-[6px] text-zinc-600 font-mono tracking-widest">HUD ACTIVE</span>
              </div>
              
              {/* Hood vents */}
              <div className="flex justify-between px-16 mt-6">
                <div className="w-8 h-2 bg-black rounded-full border border-zinc-800" />
                <div className="w-8 h-2 bg-black rounded-full border border-zinc-800" />
              </div>

              {/* Front headlamps */}
              <div className="flex justify-between px-6 mb-2 mt-auto">
                <div className="w-12 h-1.5 bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)] rounded-full" />
                <div className="w-12 h-1.5 bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.8)] rounded-full" />
              </div>
            </div>
          </div>

          {/* Layer 2: Left Scissor Door */}
          <div
            ref={leftDoorRef}
            className="absolute left-[-20px] top-[20%] w-[30px] h-[100px] z-35 origin-right"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            <div className="w-full h-full bg-zinc-900 border border-zinc-700/80 rounded-[10px_0_0_10px] shadow-lg flex items-center justify-center">
              <div className="w-1 h-8 bg-amber-500/80 rounded" />
            </div>
          </div>

          {/* Layer 3: Right Scissor Door */}
          <div
            ref={rightDoorRef}
            className="absolute right-[-20px] top-[20%] w-[30px] h-[100px] z-35 origin-left"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            <div className="w-full h-full bg-zinc-900 border border-zinc-700/80 rounded-[0_10px_10px_0] shadow-lg flex items-center justify-center">
              <div className="w-1 h-8 bg-amber-500/80 rounded" />
            </div>
          </div>

          {/* Layer 4: Active Aero Spoiler (Rear Wing) */}
          <div
            ref={spoilerRef}
            className="absolute top-[-25px] w-[320px] h-[20px] z-25"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(10px)' }}
          >
            {/* Wing Profile */}
            <div className="w-full h-full bg-zinc-950 border border-zinc-800 rounded-sm shadow-md flex justify-between px-6 relative">
              <div className="absolute -bottom-2 left-10 w-2 h-4 bg-zinc-800" />
              <div className="absolute -bottom-2 right-10 w-2 h-4 bg-zinc-800" />
              {/* Wing flap tips */}
              <div className="w-2 h-full bg-amber-500 rounded-l" />
              <div className="w-2 h-full bg-amber-500 rounded-r" />
            </div>
          </div>

          {/* Layer 5: Wheels (4 pop-out units) */}
          {/* Front Left Wheel */}
          <div
            ref={wheelFLRef}
            className="absolute left-[-25px] top-[15%] w-[24px] h-[44px] z-20"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-full h-full bg-zinc-950 border border-zinc-700 rounded-md flex items-center justify-center shadow-xl">
              <div className="w-2 h-8 bg-zinc-800 rounded-full border border-dashed border-zinc-600 animate-spin" style={{ animationDuration: '0.5s' }} />
            </div>
          </div>

          {/* Front Right Wheel */}
          <div
            ref={wheelFRRef}
            className="absolute right-[-25px] top-[15%] w-[24px] h-[44px] z-20"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-full h-full bg-zinc-950 border border-zinc-700 rounded-md flex items-center justify-center shadow-xl">
              <div className="w-2 h-8 bg-zinc-800 rounded-full border border-dashed border-zinc-600 animate-spin" style={{ animationDuration: '0.5s' }} />
            </div>
          </div>

          {/* Rear Left Wheel */}
          <div
            ref={wheelRLRef}
            className="absolute left-[-25px] bottom-[15%] w-[26px] h-[48px] z-20"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-full h-full bg-zinc-950 border border-zinc-700 rounded-md flex items-center justify-center shadow-xl">
              <div className="w-2.5 h-10 bg-zinc-800 rounded-full border border-dashed border-zinc-600 animate-spin" style={{ animationDuration: '0.4s' }} />
            </div>
          </div>

          {/* Rear Right Wheel */}
          <div
            ref={wheelRRRef}
            className="absolute right-[-25px] bottom-[15%] w-[26px] h-[48px] z-20"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="w-full h-full bg-zinc-950 border border-zinc-700 rounded-md flex items-center justify-center shadow-xl">
              <div className="w-2.5 h-10 bg-zinc-800 rounded-full border border-dashed border-zinc-600 animate-spin" style={{ animationDuration: '0.4s' }} />
            </div>
          </div>

          {/* Layer 6: Tri-Motor Electric Chassis (Base) */}
          <div
            ref={chassisRef}
            className="absolute inset-x-4 inset-y-1 z-10"
            style={{ transformStyle: 'preserve-3d', transform: 'translateZ(0px)' }}
          >
            {/* Chassis bed and battery pack */}
            <div className="w-full h-full bg-zinc-950 rounded-[40px] border-2 border-zinc-800 p-4 flex flex-col justify-between relative shadow-inner">
              {/* Battery cell grid */}
              <div className="w-full h-1/2 bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center overflow-hidden">
                <div className="w-full h-full opacity-30 bg-[linear-gradient(to_right,#eab308_1px,transparent_1px),linear-gradient(to_bottom,#eab308_1px,transparent_1px)] [background-size:6px_6px]" />
                <span className="absolute text-[8px] font-mono text-amber-500/80 tracking-widest uppercase">90kWh Battery</span>
              </div>

              {/* Rear lightbar grid */}
              <div className="w-full h-2 bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.8)] rounded-full mt-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Features Overlay */}
      <div className="absolute bottom-16 right-12 z-20 flex gap-12 text-left">
        <div>
          <span className="text-xs text-amber-400 font-mono block">0-60 MPH</span>
          <span className="text-lg font-bold text-white block mt-1">1.8 Seconds</span>
        </div>
        <div>
          <span className="text-xs text-purple-400 font-mono block">MAX SPEED</span>
          <span className="text-lg font-bold text-white block mt-1">260 MPH</span>
        </div>
        <div>
          <span className="text-xs text-cyan-400 font-mono block">RANGE</span>
          <span className="text-lg font-bold text-white block mt-1">420 Miles</span>
        </div>
      </div>
    </div>
  );
}
